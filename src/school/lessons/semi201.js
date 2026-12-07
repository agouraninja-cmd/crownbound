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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'semi201-5',
    title: 'Practice: Bands, Gaps and Light',
    minutes: 12,
    goals: [
      'Convert between photon energy, wavelength and band gap without a units slip',
      'Pick a material for a wanted color or a detector’s range',
      'Check your own answer before you trust it',
    ],
    steps: [
      {
        say: 'Welcome back to the Clean Room. Unit one gave you the ideas. This unit gives you reps, because engineers get sure by doing.',
        board: {
          title: 'SEMI 201 · Lesson 5: Practice with gaps and light',
          lines: [
            'One worked case, then two of your own',
            'The one formula: E (eV) = 1,240 ÷ λ (nm)',
            'The usual slips: nm vs µm, which way to divide',
            'Sanity-check every answer against a known color',
          ],
        },
      },
      { say: 'Start with a real request. A designer wants a green indicator LED at 520 nm. Your job: what band gap should its material have?' },
      {
        say: 'Same formula, turned around. Energy is 1,240 divided by the wavelength. Then ask what material has a gap like that.',
        board: {
          title: 'Worked case: a 520 nm green LED',
          lines: [
            'E = 1,240 ÷ 520 = 2.38 eV',
            'Silicon (1.12 eV) and GaAs (1.42 eV) are far too small',
            'GaN (3.4 eV) alone is too wide',
            'Indium added to GaN lowers its gap: InGaN reaches green',
          ],
        },
      },
      { say: 'Now the sanity check. Red is about 1.9 eV, blue about 2.7. Green sits between them, and 2.38 sits between 1.9 and 2.7. Believable.' },
      {
        check: {
          ask: 'A student finds germanium’s cutoff (gap 0.67 eV) as 1,240 × 0.67 = 831 nm. What went wrong?',
          replies: [
            'Nothing, 831 nm is right',
            'He multiplied: it is 1,240 ÷ 0.67, about 1,850 nm',
            'He should have used joules',
          ],
          right: 1,
          why: 'Wavelength is 1,240 divided by the gap. Germanium’s gap is smaller than silicon’s, so its cutoff must be longer than 1,100 nm. 831 fails that check.',
        },
      },
      { say: 'Units are the other trap. Wavelengths in data sheets come in nanometers and in micrometers. 1.55 µm is 1,550 nm. Convert before you divide.' },
      {
        say: 'You can also use 1.24 over the wavelength in micrometers. Same formula, same answer. Pick one and stay with it.',
        board: {
          title: 'Units that trip people',
          lines: [
            '1 µm = 1,000 nm',
            'E (eV) = 1.24 ÷ λ (µm) is the same formula',
            'Only turn eV into joules if asked: 1 eV = 1.602 × 10⁻¹⁹ J',
            'Long wavelength means low energy means small gap',
          ],
        },
      },
      {
        solve: {
          title: 'A detector for 1,550 nm',
          prompt: 'A fiber-optic detector must respond to light out to 1,550 nm. What is the largest band gap, in eV, its material may have? Use E = 1,240 ÷ λ.',
          answer: 0.8,
          tolerance: 0.02,
          unit: 'eV',
          hints: [
            'The detector absorbs a photon only if the photon energy is at least the gap.',
            'The limit is the gap equal to the photon energy at 1,550 nm: 1,240 ÷ 1,550.',
          ],
          solution: 'E = 1,240 ÷ 1,550 = 0.80 eV. The gap must be 0.80 eV or less, so silicon (1.12 eV) is out. Germanium (0.67 eV) and InGaAs work.',
          after: 'That is why fiber-optic receivers use InGaAs or germanium, not silicon.',
        },
      },
      { say: 'Next: what happens to a photon much stronger than the gap. A violet photon at 400 nm carries 3.1 eV. Silicon only needs 1.12 of it.' },
      {
        say: 'One photon makes one pair. The extra energy is not stored. The carrier sheds it as heat in the crystal, in a few picoseconds.',
        board: {
          title: 'Photons above the gap',
          lines: [
            'One photon makes one electron-hole pair, whatever its energy',
            '400 nm photon: 3.1 eV in, 1.12 eV kept as the pair',
            'The other 1.98 eV warms the crystal',
            'This is one reason solar cells top out below 100 %',
          ],
        },
      },
      { say: 'That is why a solar cell’s efficiency has a ceiling. Photons below the gap are wasted, and photons far above it waste their excess as heat.' },
      {
        check: {
          ask: 'A 700 nm red photon (1.77 eV) and a 400 nm violet photon (3.1 eV) each hit a silicon cell. Which gives more electrical output per photon?',
          replies: [
            'Violet: it has more energy',
            'Red: its energy is closer to the gap',
            'Both make one pair, so about the same current',
          ],
          right: 2,
          why: 'Each absorbed photon makes one pair, so the current is about the same. The violet photon’s extra energy turns to heat.',
        },
      },
      {
        solve: {
          title: 'Wavelength of a blue LED',
          prompt: 'A blue LED die is made of a material with a band gap of 2.76 eV. At about what wavelength, in nm, does it emit? Use λ = 1,240 ÷ E.',
          answer: 449,
          tolerance: 3,
          unit: 'nm',
          hints: [
            'The photon energy is about equal to the gap: 2.76 eV.',
            'λ = 1,240 ÷ 2.76. Check: blue should land near 450 nm.',
          ],
          solution: 'λ = 1,240 ÷ 2.76 = 449 nm. That is deep blue, right where you expect it.',
          after: 'Notice the check passed: blue is near 450 nm. Always look for that.',
        },
      },
      {
        lab: {
          title: 'Matching light to a gap',
          at: 0,
          intro: 'Come to the demonstration table. A small silicon cell sits under three sources, and Jun-ho’s germanium detector waits beside it.',
          steps: [
            {
              do: 'Aim the 940 nm infrared LED at the silicon cell',
              see: 'The cell’s meter jumps. 940 nm is 1.32 eV, above silicon’s 1.12 eV gap, so photons make pairs.',
            },
            {
              do: 'Swap in the 1,310 nm laser',
              ask: 'A 1,310 nm photon carries 0.95 eV. What does the silicon cell’s meter do?',
              replies: [
                'Jumps, like it did for 940 nm',
                'Stays at zero: 0.95 eV is below 1.12 eV',
                'Shows a small reading that grows with heat',
              ],
              right: 1,
              why: 'The photon is below the gap, so silicon cannot absorb it. The light passes through and the meter stays near zero.',
            },
            {
              do: 'Point the 1,310 nm laser at the germanium detector',
              see: 'Its meter jumps. Germanium’s 0.67 eV gap is below 0.95 eV, so it absorbs the light.',
            },
            {
              do: 'Choose one detector for both 940 and 1,310 nm',
              ask: 'Which detector material covers both wavelengths?',
              replies: ['Silicon', 'Germanium, or InGaAs', 'Either one: they behave the same'],
              right: 1,
              why: 'Only a gap below 0.95 eV catches both. Silicon misses 1,310 nm. Germanium and InGaAs catch both.',
            },
          ],
          record: 'In your own words: how do you decide whether a material can detect a given light?',
          after: 'Compare the photon’s energy to the gap. Do that first, every time.',
        },
      },
      { say: 'Here is the habit that separates careful engineers: check your own work before anyone else does. Three quick tests catch most mistakes.' },
      {
        say: 'Look at the board. Units, direction, and a known color or wavelength. It takes ten seconds and saves a wrong part order.',
        board: {
          title: 'Check your own work',
          lines: [
            'Units: nm or µm? eV or J?',
            'Direction: small gap gives long wavelength',
            'Known marks: red 650, green 520, blue 460, Si cutoff 1,100',
            'Say the answer in words: does it make sense?',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you check a gap-and-wavelength answer before trusting it?',
          look: ['units', 'direction', 'known', 'wavelength'],
          model: 'I check the units first, nanometers or micrometers. Then the direction: a small gap should give a long wavelength. Then I compare with known marks like silicon’s 1,100 nm cutoff or blue near 450 nm.',
        },
      },
      { pause: PAUSE },
      { say: 'Good. Gaps and light are now a routine skill. Next lesson, the same drill on carriers and doping.' },
    ],
    recap: [
      'E (eV) = 1,240 ÷ λ (nm) works both ways: find a gap from a color, or a cutoff from a gap.',
      'Convert nm and µm first. Never multiply where you should divide: a small gap means a long wavelength.',
      'A photon above the gap makes one pair. Its extra energy becomes heat.',
      'Check every answer: units, direction and a known landmark such as 1,100 nm for silicon.',
    ],
    words: [
      { term: 'cutoff wavelength', means: 'the longest wavelength a material absorbs, set by its band gap' },
      { term: 'photon energy', means: 'energy of one light particle, 1,240 ÷ wavelength in nm, in eV' },
      { term: 'InGaAs', means: 'indium gallium arsenide: a material for infrared detectors out past 1,500 nm' },
      { term: 'sanity check', means: 'a quick test that an answer is the right size and direction' },
    ],
    homework: {
      deed: 'Make a one-page cheat sheet of gaps, cutoffs and LED colors',
      how: '1) On paper or a spreadsheet, list silicon 1.12, germanium 0.67, GaAs 1.42, GaN 3.4 and InGaAs about 0.74 eV. 2) Next to each, compute the cutoff wavelength with 1,240 ÷ gap and say infrared, visible or ultraviolet. 3) Add a row each for red, green and blue LEDs (650, 520 and 460 nm) with their photon energies. 4) Write one sentence on which of your rows you would check with a known landmark. Keep the sheet: you will use it all unit.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'semi201-6',
    title: 'Practice: Carriers, Doping and Resistivity',
    minutes: 13,
    goals: [
      'Find electron and hole densities, including when both dopants are present',
      'Compute resistivity from doping, and doping from a resistivity reading',
      'Catch the common slips in a doping problem',
    ],
    steps: [
      {
        say: 'Today you work doping problems the way a process engineer does. Same four steps every time, so you never lose your place.',
        board: {
          title: 'SEMI 201 · Lesson 6: Practice with doping',
          lines: [
            'Four steps: type, majority density, mobility, resistivity',
            'Both dopants present? Subtract the smaller',
            'Run it backward: from resistivity to doping',
            'Catch the usual slips',
          ],
        },
      },
      {
        say: 'A worked case. Boron at 5 × 10¹⁶ per cm³. Type first, then the majority density, then the minority from n times p equals ni squared.',
        board: {
          title: 'Worked case: boron at 5 × 10¹⁶',
          lines: [
            'Boron is group III: p-type',
            'p ≈ NA = 5 × 10¹⁶ cm⁻³',
            'n = ni² ÷ p = 10²⁰ ÷ (5 × 10¹⁶) = 2,000 cm⁻³',
            'Holes outnumber electrons by 2.5 × 10¹³ to one',
          ],
        },
      },
      { say: 'Check the answer. Five times 10¹⁶ holes against 2,000 electrons. One kind overwhelming the other is just what a doped sample looks like.' },
      { say: 'Real wafers often hold both kinds of dopant. Donors and acceptors cancel each other, so what counts is the difference.' },
      {
        say: 'Put 8 × 10¹⁶ phosphorus and 3 × 10¹⁶ boron in the same silicon. Each boron soaks up one electron from a phosphorus. The larger one wins.',
        board: {
          title: 'Compensation: both dopants present',
          lines: [
            'Net doping = larger − smaller',
            'ND = 8 × 10¹⁶, NA = 3 × 10¹⁶: n-type',
            'n ≈ ND − NA = 5 × 10¹⁶ cm⁻³',
            'p = ni² ÷ n = 2,000 cm⁻³',
          ],
        },
      },
      { say: 'Foundries do this on purpose. They dope a wafer one type, then add more of the opposite type in a region to flip it. That makes a well.' },
      {
        check: {
          ask: 'A sample has 2 × 10¹⁶ phosphorus and 5 × 10¹⁶ boron per cm³. What type is it, and about what is the majority density?',
          replies: [
            'n-type, 2 × 10¹⁶',
            'p-type, 3 × 10¹⁶',
            'p-type, 7 × 10¹⁶',
          ],
          right: 1,
          why: 'Boron outnumbers phosphorus, so it is p-type. The net density is the difference: 5 × 10¹⁶ − 2 × 10¹⁶ = 3 × 10¹⁶.',
        },
      },
      {
        say: 'Now resistivity. The recipe never changes: pick the right mobility for the majority carrier, find sigma, and take its reciprocal.',
        board: {
          title: 'From doping to resistivity',
          lines: [
            'σ = q × (majority density) × µ',
            'n-type: use µn = 1,350. p-type: use µp = 480',
            'ρ = 1 ÷ σ, in ohm-cm',
            'Lightly doped numbers: heavy doping lowers µ',
          ],
        },
      },
      {
        solve: {
          title: 'Resistivity of a compensated bar',
          prompt: 'Silicon holds 8 × 10¹⁶ phosphorus and 3 × 10¹⁶ boron per cm³. Take µn = 1,350 cm²/V·s and q = 1.602 × 10⁻¹⁹ C. What is its resistivity, in ohm-cm?',
          answer: 0.0925,
          tolerance: 0.002,
          unit: 'ohm-cm',
          hints: [
            'Net doping is 8 × 10¹⁶ − 3 × 10¹⁶ = 5 × 10¹⁶, so n ≈ 5 × 10¹⁶ and it is n-type.',
            'σ = 1.602 × 10⁻¹⁹ × 5 × 10¹⁶ × 1,350 = 10.8 S/cm. Now ρ = 1 ÷ σ.',
          ],
          solution: 'n ≈ 5 × 10¹⁶. σ = (1.602 × 10⁻¹⁹)(5 × 10¹⁶)(1,350) = 10.81 S/cm. ρ = 1 ÷ 10.81 = 0.0925 ohm-cm.',
          after: 'Under a tenth of an ohm-centimeter. Hold on to that number for the next one.',
        },
      },
      {
        solve: {
          title: 'Resistivity of lightly doped p-type',
          prompt: 'Silicon has 2 × 10¹⁵ boron per cm³ and no donors. Take µp = 480 cm²/V·s. What is its resistivity, in ohm-cm?',
          answer: 6.5,
          tolerance: 0.1,
          unit: 'ohm-cm',
          hints: [
            'It is p-type, so only holes matter: σ = q × p × µp.',
            'σ = 1.602 × 10⁻¹⁹ × 2 × 10¹⁵ × 480 = 0.154 S/cm. Now take the reciprocal.',
          ],
          solution: 'σ = (1.602 × 10⁻¹⁹)(2 × 10¹⁵)(480) = 0.1538 S/cm. ρ = 1 ÷ 0.1538 = 6.5 ohm-cm.',
          after: 'Six and a half. Less doping, much higher resistivity: that is the trend to expect.',
        },
      },
      {
        say: 'Now run it backward, which is what happens on the job. A wafer arrives with a resistivity on its label, and you need the doping.',
        board: {
          title: 'From resistivity back to doping',
          lines: [
            'n = 1 ÷ (q ρ µn)   or   p = 1 ÷ (q ρ µp)',
            'n-type wafer, ρ = 1 ohm-cm, µn = 1,350',
            'n = 1 ÷ (1.602 × 10⁻¹⁹ × 1 × 1,350)',
            'n ≈ 4.6 × 10¹⁵ cm⁻³',
          ],
        },
      },
      { say: 'On the job a wafer is ordered as, say, “n-type, 1 to 10 ohm-cm.” You will convert between that label and the doping all the time.' },
      {
        lab: {
          title: 'Which wafer, how much doping',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has two unlabeled wafers, C and D. We will find each one’s type and doping.',
          steps: [
            {
              do: 'Run the hot probe on wafer C',
              see: 'The hot probe reads negative: mobile holes spread from it and leave negative acceptor ions. Wafer C is p-type.',
            },
            {
              do: 'Four-point probe wafer C: 0.1 ohm-cm',
              ask: 'Wafer C is p-type at 0.1 ohm-cm. Use p = 1 ÷ (q ρ µp) with µp = 480. About what is its doping?',
              replies: ['1.3 × 10¹⁵', '1.3 × 10¹⁷', '1.3 × 10¹⁹'],
              right: 1,
              why: '1 ÷ (1.602 × 10⁻¹⁹ × 0.1 × 480) = 1.3 × 10¹⁷ per cm³. Lower resistivity means more dopant.',
            },
            {
              do: 'Measure wafer D: n-type, 10 ohm-cm',
              ask: 'Use n = 1 ÷ (q ρ µn) with µn = 1,350. About what is wafer D’s doping?',
              replies: ['4.6 × 10¹⁶', '4.6 × 10¹⁴', '1.3 × 10¹⁷'],
              right: 1,
              why: '1 ÷ (1.602 × 10⁻¹⁹ × 10 × 1,350) = 4.6 × 10¹⁴ per cm³. Higher resistivity means very light doping.',
            },
            {
              do: 'Compare the two wafers',
              ask: 'Which wafer carries more dopant per cm³?',
              replies: ['Wafer D, because it is n-type', 'Wafer C, by a factor near 300', 'They carry about the same'],
              right: 1,
              why: '1.3 × 10¹⁷ ÷ 4.6 × 10¹⁴ is about 280. Part of that is mobility, but the doping gap is real.',
            },
          ],
          record: 'In your own words: how do you go from a resistivity reading to a doping level?',
          after: 'That is exactly how a fab checks incoming wafers against their order.',
        },
      },
      { say: 'Now the slips. These four account for most wrong answers on doping problems, and you will find them in your own work.' },
      {
        say: 'Look at the board. Each slip has a quick test. Memorize the test, not the slip.',
        board: {
          title: 'Slips to catch',
          lines: [
            'Minority carriers are never zero: n × p = ni²',
            'Wrong mobility: p-type uses µp, not µn',
            'Both dopants present: subtract, do not add',
            'cm⁻³ vs m⁻³: 1 cm⁻³ = 10⁶ m⁻³',
          ],
        },
      },
      {
        check: {
          ask: 'A student finds a p-type sample’s resistivity using µn = 1,350 instead of µp = 480. His ρ will be...',
          replies: [
            'Too high, by a factor near 2.8',
            'Too low, by a factor near 2.8',
            'Exactly right: the mobility cancels',
          ],
          right: 1,
          why: 'Bigger mobility means bigger conductivity, so a smaller resistivity. 1,350 ÷ 480 is about 2.8 times too low.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist for any doping problem in four short lines.',
          example: '1) Which dopant is bigger? That sets the type. 2) Net doping gives the majority density. 3) Mass action gives the minority. 4) Right mobility for resistivity.',
        },
      },
      { pause: PAUSE },
      { say: 'Four steps and four slips. Keep the checklist where you can see it. Next we do the same for currents and fields.' },
    ],
    recap: [
      'Work every doping problem in four steps: type, majority density, mobility, resistivity.',
      'When both dopants are present they cancel: the net doping is the larger minus the smaller.',
      'Backward: n = 1 ÷ (q ρ µn) or p = 1 ÷ (q ρ µp) turns a resistivity reading into a doping level.',
      'Watch for wrong mobility, a forgotten minority carrier, adding instead of subtracting, and cm⁻³ against m⁻³.',
    ],
    words: [
      { term: 'compensation', means: 'donors and acceptors in the same crystal cancelling, so only the difference counts' },
      { term: 'net doping', means: 'the larger dopant density minus the smaller when both are present' },
      { term: 'four-point probe', means: 'an instrument that measures resistivity or sheet resistance with four contacts' },
      { term: 'incoming inspection', means: 'checking that a delivery of wafers matches what was ordered' },
    ],
    homework: {
      deed: 'Fill a table of doping, carriers and resistivity for six samples',
      how: '1) In a spreadsheet make columns: ND, NA, type, majority density, minority density, resistivity. 2) Enter six samples, for example (10¹⁵, 0), (10¹⁶, 0), (0, 10¹⁶), (0, 10¹⁷), (6 × 10¹⁶, 2 × 10¹⁶) and (3 × 10¹⁵, 5 × 10¹⁵). 3) Use formulas: type from which dopant is bigger, net doping, ni² ÷ majority, and 1 ÷ (q × majority × µ) with µn 1,350 and µp 480. 4) Add one line on which sample you would trust least, since mobility falls at heavy doping. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'semi201-7',
    title: 'Practice: Currents, Fields and Distances',
    minutes: 13,
    goals: [
      'Find the current through a doped bar from its voltage and size',
      'Compute a transit time and a diffusion current from given numbers',
      'Choose drift, diffusion or both for a situation, and catch unit slips',
    ],
    steps: [
      {
        say: 'Today the question is: how much current actually flows? Real parts have a length, an area and a battery. Let’s use all three.',
        board: {
          title: 'SEMI 201 · Lesson 7: Practice with currents',
          lines: [
            'From volts and size to field, current density, current',
            'Transit time: how long a carrier takes to cross',
            'Diffusion current from a gradient',
            'Units: cm, not µm, inside every formula',
          ],
        },
      },
      {
        say: 'A worked case. A doped bar, n-type, 10¹⁶ per cm³, 1 mm long, with a 10 by 10 micron cross section. Five volts across it. What current?',
        board: {
          title: 'Worked case: the doped bar',
          lines: [
            'L = 1 mm = 0.1 cm.  E = 5 V ÷ 0.1 cm = 50 V/cm',
            'J = q n µn E = 1.602×10⁻¹⁹ × 10¹⁶ × 1,350 × 50',
            'J = 108 A/cm²',
            'A = 10 µm × 10 µm = 10⁻⁴ cm².  I = J × A = 10.8 mA',
          ],
        },
      },
      {
        say: 'Always cross-check by a second route. Resistivity is 0.46 ohm-cm, so R is rho times L over A: 0.46 times 0.1 over 10⁻⁴ is 460 ohms.',
      },
      { say: 'Five volts over 460 ohms is 10.8 milliamps. Two routes, one answer. When a check agrees, you can stop worrying.' },
      { say: 'Notice every length was turned into centimeters first. Skipping that step is the most common error in this whole subject.' },
      {
        check: {
          ask: 'A voltage of 2 V is applied across a 20 µm-long region. What is the field, in V/cm?',
          replies: [
            '0.1 V/cm',
            '10⁶ V/cm',
            '1,000 V/cm',
          ],
          right: 2,
          why: '20 µm is 2 × 10⁻³ cm. E = 2 V ÷ 0.002 cm = 1,000 V/cm. Convert to centimeters first: the formulas use cm.',
        },
      },
      {
        solve: {
          title: 'Current through a p-type bar',
          prompt: 'The same bar, but p-type with 10¹⁶ boron per cm³. Length 0.1 cm, area 10⁻⁴ cm², 5 V across it, µp = 480 cm²/V·s. Find the current in milliamps.',
          answer: 3.85,
          tolerance: 0.05,
          unit: 'mA',
          hints: [
            'E = 5 V ÷ 0.1 cm = 50 V/cm. Then J = q p µp E.',
            'J = 1.602 × 10⁻¹⁹ × 10¹⁶ × 480 × 50 = 38.45 A/cm². Multiply by the area 10⁻⁴ cm².',
          ],
          solution: 'E = 50 V/cm. J = (1.602 × 10⁻¹⁹)(10¹⁶)(480)(50) = 38.45 A/cm². I = J × A = 38.45 × 10⁻⁴ A = 3.85 mA.',
          after: 'Smaller than the n-type bar, because holes move more slowly than electrons.',
        },
      },
      { say: 'Electrons diffuse at about 35 cm²/s, holes at about 12. If a problem hands you mobility instead, use D = (kT/q) µ.' },
      {
        say: 'Next, speed of a device. A carrier crossing a region takes time equal to length over drift velocity. That is the transit time.',
        board: {
          title: 'Transit time',
          lines: [
            't = L ÷ v, with v = µ E',
            'L = 10 µm = 10⁻³ cm, E = 1,000 V/cm',
            'v = 1,350 × 1,000 = 1.35 × 10⁶ cm/s',
            't = 10⁻³ ÷ 1.35 × 10⁶ = 0.74 ns',
          ],
        },
      },
      { say: 'Under a nanosecond is fast, but not free. Chips run at billions of cycles a second, so every transit time counts.' },
      {
        say: 'And the diffusion recipe, with a check built in so you do not slip on the powers of ten. Convert micrometers to centimeters first.',
        board: {
          title: 'Diffusion recipe',
          lines: [
            'Gradient = change in density ÷ distance, in cm⁻⁴',
            'Convert first: 4 µm = 4 × 10⁻⁴ cm',
            'J = q × D × gradient',
            'Check: flow runs toward the sparser side',
          ],
        },
      },
      {
        solve: {
          title: 'Hole diffusion current',
          prompt: 'In n-type silicon the hole density falls evenly from 3 × 10¹⁶ to 1 × 10¹⁶ cm⁻³ over 4 µm (4 × 10⁻⁴ cm). Dp = 12.4 cm²/s. What is the hole diffusion current density, in A/cm²?',
          answer: 99.3,
          tolerance: 1.5,
          unit: 'A/cm²',
          hints: [
            'Gradient = change in density ÷ distance = 2 × 10¹⁶ ÷ (4 × 10⁻⁴ cm).',
            'Gradient = 5 × 10¹⁹. Then J = q Dp × gradient = 1.602 × 10⁻¹⁹ × 12.4 × 5 × 10¹⁹.',
          ],
          solution: 'Gradient = 2 × 10¹⁶ ÷ 4 × 10⁻⁴ = 5 × 10¹⁹ cm⁻⁴. J = q Dp gradient = (1.602 × 10⁻¹⁹)(12.4)(5 × 10¹⁹) = 99.3 A/cm², about 100.',
          after: 'The holes flow toward the sparser side, down the gradient, with no battery at all.',
        },
      },
      { say: 'Velocity saturation matters in modern chips. A 100 nanometer transistor with one volt across it sees 100,000 V/cm, far past Ohm’s law.' },
      {
        lab: {
          title: 'Ohm’s law, and where it bends',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has the 1 mm bar from the board and a second bar only 10 microns long. We will sweep both.',
          steps: [
            {
              do: 'Apply 1, 2 and 4 V across the 1 mm bar',
              see: 'The currents read 2.2, 4.3 and 8.7 mA: a straight line through zero. That is drift at modest field, 460 ohms all the way.',
            },
            {
              do: 'Predict the current at 8 V',
              ask: 'The line is straight at 460 ohms. What current flows at 8 V?',
              replies: ['8.7 mA', '17 mA', '35 mA'],
              right: 1,
              why: '8 V ÷ 460 ohms is 17 mA. A straight line means current doubles when voltage doubles.',
            },
            {
              do: 'Sweep the 10 µm bar from 0 to 10 V',
              see: 'The line bends over and flattens at the top. 10 V across 10 µm is 10,000 V/cm, where electrons reach their speed limit.',
            },
            {
              do: 'Explain the flattening',
              ask: 'Why does the current stop growing in proportion?',
              replies: [
                'The bar heats and melts',
                'Diffusion starts to cancel drift',
                'Velocity saturation: carriers hit their speed limit',
              ],
              right: 2,
              why: 'Above about 10⁴ V/cm drift velocity stops rising with the field and sits near 10⁷ cm/s. Short, high-field devices live in this regime.',
            },
          ],
          record: 'In your own words: when does current follow Ohm’s law, and when does it stop?',
          after: 'Ohm’s law holds until the field gets huge. Modern transistors work past that edge.',
        },
      },
      { say: 'Last skill: reading a situation. Is it drift, diffusion, or both? Ask two questions. Is there a field? Is there a crowd?' },
      {
        check: {
          ask: 'A bar of silicon has electrons crowded at its left end, and no voltage is applied. Which way does net electron flow go?',
          replies: [
            'Left to right, by diffusion',
            'Right to left, by drift',
            'There is none: drift and diffusion cancel',
          ],
          right: 0,
          why: 'No field means no drift. The crowd at the left spreads toward the empty right, which is diffusion.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you tell whether a problem needs drift, diffusion, or both?',
          look: ['field', 'gradient', 'voltage', 'crowd'],
          model: 'I ask two questions. Is there an electric field, from a voltage? That means drift. Is there a gradient, with more carriers in one place than another? That means diffusion. If both are present, I add the currents.',
        },
      },
      { pause: PAUSE },
      { say: 'Fields, gradients, lengths. Convert units, cross-check with a second route. Next lesson goes back to the junction and builds real circuits.' },
    ],
    recap: [
      'From a bar: E = V ÷ L, J = q n µ E, I = J × A. Cross-check with R = ρ L ÷ A.',
      'Transit time t = L ÷ (µE). Convert micrometers to centimeters before using the formulas.',
      'Diffusion current needs a gradient: J = q D × (density change ÷ distance).',
      'At very high fields velocity saturates, and the line bends away from Ohm’s law.',
    ],
    words: [
      { term: 'current density', means: 'current per unit area, J, in amperes per cm²' },
      { term: 'transit time', means: 'how long a carrier takes to cross a region, length ÷ velocity' },
      { term: 'velocity saturation', means: 'the speed limit, about 10⁷ cm/s, carriers reach at very high fields' },
      { term: 'gradient', means: 'how fast a quantity changes with distance, such as carriers per cm³ per cm' },
    ],
    homework: {
      deed: 'Predict and measure the resistance of a length of copper wire',
      how: '1) Find a long length of thin copper wire: at least 10 meters of 28 to 30 gauge magnet wire or a spool of hookup wire (short, thick wire reads far below a cheap meter’s resolution). Measure its length with a tape and its diameter with a caliper, or read its gauge. 2) Look up copper’s resistivity (1.7 × 10⁻⁶ ohm-cm) and compute R = ρ L ÷ A with A = π d² ÷ 4, in cm. 3) If you own a multimeter, touch its probes together and note that reading, then measure the wire’s resistance on its lowest range, subtract the probe reading and compare. If not, compute a second wire. 4) Write two sentences on whether drift in a wire is fast or slow, and on why the answer for silicon is so much larger.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'semi201-8',
    title: 'Practice: The Diode Equation in Real Circuits',
    minutes: 13,
    goals: [
      'Find a diode’s voltage from a current, and its current from a circuit, in two passes',
      'Predict what changes when a supply or resistor changes',
      'Avoid the usual diode slips',
    ],
    steps: [
      {
        say: 'Today you put a diode in a real circuit. Real diodes always sit with a resistor, and the resistor decides the current.',
        board: {
          title: 'SEMI 201 · Lesson 8: The diode in a circuit',
          lines: [
            'Diode voltage from current: 60 mV per factor of ten',
            'Current from a circuit: guess, compute, refine',
            'Predict what a change in supply does',
            'Slips: assuming 0.7 V, missing the resistor',
          ],
        },
      },
      {
        say: 'We’ll use the diode from the probe station: 0.60 volts at 1 milliamp, and 60 millivolts per decade of current. First, voltage from a current.',
        board: {
          title: 'Voltage for a given current',
          lines: [
            'V = 0.60 + 0.06 × log₁₀(I in mA)',
            'I = 20 mA: log₁₀ 20 = 1.30, so V = 0.678 V',
            'I = 0.1 mA: log₁₀ 0.1 = −1, so V = 0.54 V',
            'Ten times the current costs only 60 mV',
          ],
        },
      },
      { say: 'Now a circuit. A five volt supply, a 1 kilohm resistor and the diode in series. Same current everywhere, so the two voltages add to five.' },
      { say: 'Real diodes are often a little steeper than the ideal 60 millivolts a decade. Use the rule as your estimate, and measure when it matters.' },
      {
        say: 'You cannot solve it in one shot, because the diode voltage depends on the current. So guess, compute, refine. It converges in two passes.',
        board: {
          title: 'Worked case: 5 V, 1 kΩ, diode',
          lines: [
            'Guess V = 0.7 V: I = (5 − 0.7) ÷ 1,000 = 4.3 mA',
            'Refine: V = 0.60 + 0.06 × log₁₀ 4.3 = 0.638 V',
            'Again: I = (5 − 0.638) ÷ 1,000 = 4.36 mA',
            'Done: the answer barely moved, so it converged',
          ],
        },
      },
      { say: 'Notice the guess barely mattered. A big change in diode voltage needs a huge change in current, so the resistor sets the current.' },
      { say: 'Always check by adding the voltages. The resistor’s drop plus the diode’s drop must equal the supply, or something is off.' },
      {
        solve: {
          title: 'Two passes, 3.3 V and 330 ohms',
          prompt: 'Supply 3.3 V, resistor 330 ohms, the same diode (0.60 V at 1 mA, 60 mV per decade). Start by guessing Vd = 0.7 V, refine once. What is the current in mA?',
          answer: 8.0,
          tolerance: 0.1,
          unit: 'mA',
          hints: [
            'Pass 1: I = (3.3 − 0.7) ÷ 330 = 7.88 mA. Then Vd = 0.60 + 0.06 × log₁₀ 7.88 = 0.654 V.',
            'Pass 2: I = (3.3 − 0.654) ÷ 330. Do the division.',
          ],
          solution: 'Pass 1: I = 2.6 ÷ 330 = 7.88 mA, so Vd = 0.60 + 0.06 × 0.897 = 0.654 V. Pass 2: I = (3.3 − 0.654) ÷ 330 = 8.02 mA.',
          after: 'About 8 milliamps. A third pass would change it by a hair.',
        },
      },
      {
        check: {
          ask: 'You raise the supply in a diode and 1 kΩ circuit from 5 V to 10 V. About what happens to the current?',
          replies: [
            'It stays the same: the diode regulates it',
            'It roughly doubles: the diode’s drop barely moves',
            'It rises ten times, one decade per 60 mV',
          ],
          right: 1,
          why: 'The diode drop moves only a few tens of millivolts. Nearly all of the extra 5 V lands across the resistor, so current goes from about 4.3 mA to 9.3 mA.',
        },
      },
      {
        solve: {
          title: 'Voltage at 20 milliamps',
          prompt: 'Same diode, 0.60 V at 1 mA and 60 mV per decade. What forward voltage does it show at 20 mA? (log₁₀ 20 = 1.301)',
          answer: 0.678,
          tolerance: 0.003,
          unit: 'V',
          hints: [
            '20 mA is 20 times 1 mA, which is log₁₀ 20 = 1.301 decades above.',
            'Voltage = 0.60 + 0.06 × 1.301.',
          ],
          solution: 'V = 0.60 + 0.06 × 1.301 = 0.678 V.',
          after: 'Twenty times the current and only 78 millivolts more.',
        },
      },
      { say: 'Check the power too. 4.36 milliamps through a kilohm is 19 milliwatts. A 100 ohm resistor at 5 volts would carry far more, so look at its rating.' },
      {
        lab: {
          title: 'A diode and a resistor on the curve tracer',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has a 1 kilohm resistor and the same diode wired in series, with a meter on each.',
          steps: [
            {
              do: 'Set the supply to 5 V and read both meters',
              see: 'The resistor reads 4.36 V and the diode 0.64 V, which add to 5. The current is 4.36 mA, as we computed.',
            },
            {
              do: 'Raise the supply to 10 V',
              ask: 'The current is now about 9.3 mA. About what does the diode read?',
              replies: ['0.66 V', '1.3 V', '0.64 V, exactly unchanged'],
              right: 0,
              why: 'A little over twice the current adds 60 × log₁₀ 2.1 = about 19 mV. So 0.64 becomes about 0.66 V.',
            },
            {
              do: 'Flip the diode around and apply 5 V',
              see: 'The current is almost zero, about a nanoamp. Nearly the whole 5 V now sits across the diode.',
            },
            {
              do: 'Read the resistor’s voltage',
              ask: 'With the diode reversed, what does the resistor read?',
              replies: ['About 5 V', 'About 0 V: almost no current flows', 'About 2.5 V'],
              right: 1,
              why: 'The blocking diode lets only a nanoamp through, so the resistor drops almost nothing, 1 nA × 1 kΩ = 1 µV.',
            },
          ],
          record: 'In your own words: why does the resistor, not the diode, set the current in a forward circuit?',
          after: 'Forward the diode is a nearly fixed drop. Reversed, it is an open switch.',
        },
      },
      { say: 'One habit first: write units with every number. 4.36 mA and 0.00436 A are the same current. 4.36 and 0.00436 side by side are a bug.' },
      { say: 'Four slips show up again and again in real circuits. I have made all four myself, so I’ll go through them.' },
      {
        say: 'Read the board. The first one, assuming 0.7 volts, is the most common. It is a decent guess for silicon, wrong for an LED.',
        board: {
          title: 'Diode slips',
          lines: [
            '0.7 V is for silicon only: a red LED is near 1.9 V',
            'No series resistor: the current has nothing to limit it',
            'Backward diode: it blocks, so the circuit does nothing',
            'mA vs A: 4.36 mA is 0.00436 A',
          ],
        },
      },
      {
        check: {
          ask: 'A student connects a red LED to 5 V through 1 kΩ and assumes the LED drops 0.7 V. His current estimate (4.3 mA) is...',
          replies: [
            'About right: all diodes drop 0.7 V',
            'Too low: red LEDs drop far less than 0.7 V',
            'Too high: a red LED drops about 1.9 V, so the real current is about 3.1 mA',
          ],
          right: 2,
          why: 'A red LED’s gap is near 1.9 eV, so it drops about 1.9 V. (5 − 1.9) ÷ 1,000 = 3.1 mA, lower than his 4.3 mA.',
        },
      },
      {
        note: {
          prompt: 'Write the two-pass method in your own words as three short steps you could follow at work.',
          example: '1) Guess the diode voltage. 2) Find the current from supply minus guess, over resistance. 3) Recompute the voltage from that current and repeat once.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now size a diode circuit. Unit three puts you at a workbench with a real task and a deadline.' },
    ],
    recap: [
      'A diode’s voltage rises about 60 mV per factor of ten in current: V = 0.60 + 0.06 log₁₀(I in mA) for our diode.',
      'In series with a resistor, guess the voltage, find the current, recompute the voltage. Two passes is enough.',
      'Raising the supply barely moves the diode’s drop, so nearly all of the change lands across the resistor.',
      'Do not assume 0.7 V for an LED, forget the resistor, or mix up mA and A.',
    ],
    words: [
      { term: 'series circuit', means: 'parts in a line, so the same current flows through each' },
      { term: 'forward drop', means: 'the voltage across a conducting diode' },
      { term: 'decade', means: 'a factor of ten, as in a decade of current' },
      { term: 'iterate', means: 'repeat a calculation, using each answer to improve the next, until it settles' },
    ],
    homework: {
      deed: 'Solve three diode circuits by hand with the two-pass method',
      how: '1) Take the diode that is 0.60 V at 1 mA and 60 mV per decade. 2) Solve for the current with: 5 V and 470 ohms, 12 V and 2.2 kilohms, 3.3 V and 100 ohms. 3) For each, show your guess, your first current, your refined voltage and the final current. 4) Check each answer by adding the two voltages to be sure they reach the supply. Photograph your page. (Answers: near 9.2 mA, 5.2 mA and 26 mA.)',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'semi201-9',
    title: 'On the Job: Reading a Diode Datasheet',
    minutes: 14,
    goals: [
      'Find the numbers that matter on a datasheet and say what each guarantees',
      'Choose between two parts for a real product, with margin',
      'Report the choice and its cost to a manager in a few sentences',
    ],
    steps: [
      {
        say: 'Unit three is the job. Today you do what a junior engineer does in the first week: choose a part from its datasheet.',
        board: {
          title: 'SEMI 201 · Lesson 9: Reading a datasheet',
          lines: [
            'The case: a protection diode for a 12 V product',
            'What a datasheet holds, and which numbers matter',
            'Absolute maximum, typical and guaranteed values',
            'Result: a short recommendation to your manager',
          ],
        },
      },
      { say: 'The case. Your manager, Dana, has a small product that runs from a 12 volt adapter and draws 300 milliamps. Someone will plug it in backward.' },
      { say: 'A diode in series with the input blocks a reversed supply, as you saw in the probe station. But it costs voltage and makes heat, so choose with care.' },
      {
        say: 'A datasheet is the maker’s promise about a part. You do not read it cover to cover. You know where the numbers live.',
        board: {
          title: 'Anatomy of a datasheet',
          lines: [
            'Front page: what it is, key ratings, package',
            'Absolute maximum ratings: limits you must never pass',
            'Electrical characteristics: what it does, with test conditions',
            'Graphs: forward voltage and leakage against current, heat',
            'Package drawing and ordering code',
          ],
        },
      },
      { say: 'Absolute maximum means damage. It is not a target. A part held at its limit may survive a minute and fail in a month. Engineers leave margin.' },
      {
        say: 'Here are two candidates. The numbers are examples in the style of real sheets. For a real part, always read the sheet for that exact part number.',
        board: {
          title: 'Part A and Part B (example numbers)',
          lines: [
            'Part A, small-signal: reverse voltage 100 V, forward 200 mA',
            'Part B, rectifier: reverse voltage 50 V, forward 1 A',
            'Both list VF at a stated current and temperature',
            'Our load: 12 V adapter (up to 15 V), 300 mA',
          ],
        },
      },
      {
        check: {
          ask: 'The product draws 300 mA. Part A is rated 200 mA forward. What is the verdict on Part A?',
          replies: [
            'Fine: 200 mA is close enough to 300',
            'Out: its current rating is below the load, with no margin',
            'Fine: its 100 V rating makes up for it',
          ],
          right: 1,
          why: 'A rating is a limit on each quantity, and one cannot pay for another. 300 mA is above Part A’s 200 mA, so it would run past its limit.',
        },
      },
      { say: 'Next, typical against guaranteed. Typical is a middle value, and some parts come in worse. Maximum and minimum are what the maker guarantees.' },
      {
        say: 'Design with the guaranteed number. A circuit that works only with typical parts will fail on the unlucky unit.',
        board: {
          title: 'Typical or guaranteed?',
          lines: [
            'Typical: a middle value. Many parts are better, some worse',
            'Maximum / minimum: guaranteed under stated conditions',
            'Design on the worst case the sheet guarantees',
            'Conditions matter: VF at 25 °C and a stated current',
          ],
        },
      },
      {
        check: {
          ask: 'A sheet gives VF as 0.85 V typical and 1.0 V maximum at 300 mA. To find the worst-case voltage left for your load, which do you use?',
          replies: ['0.85 V', '0 V', '1.0 V'],
          right: 2,
          why: 'The worst case is the largest drop the maker guarantees, 1.0 V. That leaves 11.0 V for the load. Using typical only works on a good day.',
        },
      },
      {
        solve: {
          title: 'Heat in the diode',
          prompt: 'Part B carries 300 mA, and its datasheet graph shows VF = 0.85 V at that current. How much power, in watts, does the diode turn into heat? (P = V × I)',
          answer: 0.255,
          tolerance: 0.005,
          unit: 'watts',
          hints: [
            'Power in a conducting diode is its forward voltage times its current.',
            'P = 0.85 V × 0.300 A.',
          ],
          solution: 'P = V × I = 0.85 × 0.300 = 0.255 W.',
          after: 'A quarter of a watt: warm to the touch, fine for a rectifier package.',
        },
      },
      { say: 'A quarter watt is modest. Also 0.85 volts is about 7 percent of your 12 volts, lost for the safety. Dana should hear both numbers.' },
      {
        lab: {
          title: 'Checking a diode against its datasheet',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has two sample diodes, D1 and D2, from a delivery. We will check each against the sheet’s limits.',
          steps: [
            {
              do: 'Force 10 mA forward through D1',
              see: 'D1 reads 0.74 V. The sheet’s maximum VF at 10 mA is 1.0 V.',
            },
            {
              do: 'Judge D1’s forward voltage',
              ask: 'D1 reads 0.74 V against a 1.0 V maximum. Does it pass this test?',
              replies: [
                'Yes: it is under the guaranteed maximum',
                'No: the typical value is lower',
                'It cannot be judged without reverse leakage',
              ],
              right: 0,
              why: 'The sheet guarantees VF no higher than 1.0 V. 0.74 V is inside the limit, so D1 passes this test.',
            },
            {
              do: 'Apply 50 V reverse to D2',
              see: 'D2 leaks 250 nA. The sheet’s maximum leakage at 50 V reverse is 100 nA.',
            },
            {
              do: 'Judge D2',
              ask: 'D2 leaks 250 nA against a 100 nA maximum. What is the verdict?',
              replies: [
                'Pass: nanoamps are tiny anyway',
                'Pass, if you retest after warming it',
                'Fail: it is outside the guaranteed limit, so set it aside',
              ],
              right: 2,
              why: 'The limit is what the maker promised. A part outside it is out of spec, however small the number, so you report it and set it aside.',
            },
          ],
          record: 'In your own words: why do you test against the sheet’s maximum and not its typical value?',
          after: 'That is incoming inspection: the sheet is the contract, and the tester checks it.',
        },
      },
      {
        say: 'Now your reply to Dana. Lead with the choice, give the margin on each rating, and say what it costs. Three sentences are enough.',
        board: {
          title: 'The recommendation',
          lines: [
            'Pick Part B, the rectifier',
            'Voltage: 50 V rating against a 15 V worst-case supply',
            'Current: 1 A rating against a 0.3 A load',
            'Cost: 0.85 V lost, 0.26 W of heat',
          ],
        },
      },
      {
        say: 'One more option: a Schottky diode, a metal-on-semiconductor junction, drops only about 0.3 to 0.5 volts. You will meet it later. Mention it.',
      },
      {
        say: 'And the ethics. Never bend a number to make a part fit. If nothing fits, say so. A wrong rating in a charger or a toy can start a fire.',
      },
      {
        note: {
          prompt: 'Write your three-sentence reply to Dana: the part you pick, why it is safe, and what it costs.',
          example: 'I recommend Part B. It is rated 50 V and 1 A, three times our 15 V and 0.3 A worst case. It drops about 0.85 V and dissipates 0.26 W.',
        },
      },
      { pause: PAUSE },
      { say: 'You now read a datasheet the way a working engineer does: ratings for safety, guaranteed values for design. Next, a customer’s indicator light.' },
    ],
    recap: [
      'A datasheet’s absolute maximum ratings are limits that damage a part, not targets. Leave margin on every one.',
      'Design on the guaranteed maximum or minimum, not the typical value.',
      'A forward diode loses VF × I as heat and costs VF volts from the supply.',
      'Report the choice, the margin on each rating, and the cost, in a few plain sentences.',
    ],
    words: [
      { term: 'datasheet', means: 'a maker’s document that lists a part’s ratings, behavior and test conditions' },
      { term: 'absolute maximum rating', means: 'a limit that must never be passed, or the part may be damaged' },
      { term: 'typical value', means: 'a middle value for a parameter; individual parts can be worse' },
      { term: 'margin', means: 'room kept between how a part is used and its limit' },
      { term: 'incoming inspection', means: 'testing a delivery against the datasheet before it is used' },
      { term: 'Schottky diode', means: 'a diode made from a metal-semiconductor junction, with a low forward drop' },
    ],
    homework: {
      deed: 'Read a real diode datasheet and fill in a one-page summary',
      how: '1) Search for the datasheet of a common diode, for example the 1N4148 or the 1N4001, from a maker such as onsemi, Vishay or Diodes Incorporated. 2) Copy these into a table: maximum reverse voltage, maximum forward current, VF at a stated current, reverse leakage at a stated voltage, and the conditions of each. 3) Mark which numbers are typical and which are maximum. 4) Write two sentences on whether the part suits a 12 V, 300 mA reverse-polarity protection and why. Save the summary and the PDF link.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'semi201-10',
    title: 'On the Job: Designing an LED Indicator',
    minutes: 13,
    goals: [
      'Choose a series resistor from the supply, LED voltage and target current',
      'Round to a standard value and check worst-case current and resistor power',
      'Write the bill-of-materials line and the build notes',
    ],
    steps: [
      {
        say: 'Today’s job comes from a customer. It is small, and thousands of products have it: a status light.',
        board: {
          title: 'SEMI 201 · Lesson 10: An LED indicator circuit',
          lines: [
            'The case: a status light on a USB gadget',
            'R = (supply − VF) ÷ I, then a standard value',
            'Worst case: supply, LED and resistor tolerances',
            'Resistor power and the bill of materials',
          ],
        },
      },
      { say: 'The case. A customer’s gadget runs from USB, 5 volts. They want a green status LED, bright but gentle: about 10 milliamps.' },
      { say: 'The LED’s datasheet says green: 2.1 volts typical at 10 milliamps, and 20 milliamps absolute maximum. All that is left is the resistor.' },
      {
        say: 'You did this equation in lesson 8, now as a design. Resistor drop over current. Then check what the real part does.',
        board: {
          title: 'Design: 5 V, green LED at 10 mA',
          lines: [
            'R = (5.0 − 2.1) ÷ 0.010 = 290 ohms',
            'Standard values nearby: 270 Ω and 330 Ω',
            '330 Ω: I = 2.9 ÷ 330 = 8.8 mA',
            '270 Ω: I = 2.9 ÷ 270 = 10.7 mA',
          ],
        },
      },
      { say: 'Resistors come in standard steps. E12 has twelve values per decade: 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82. Five percent parts use E24.' },
      {
        check: {
          ask: 'You calculate 290 Ω. You can buy 270 Ω or 330 Ω. The target is 10 mA and the LED’s limit is 20 mA. What is a sensible choice?',
          replies: [
            'Only 330 Ω: 270 Ω would destroy the LED',
            'Neither: it must be exactly 290 Ω',
            'Either: 270 Ω gives 10.7 mA and 330 Ω gives 8.8 mA, both safe',
          ],
          right: 2,
          why: 'Both land close to 10 mA and well under 20 mA. Rounding up is slightly gentler on the LED, but neither fails.',
        },
      },
      {
        say: 'Now worst case. USB is only roughly 5 volts, LEDs vary part to part, and resistors have tolerance. Check both extremes.',
        board: {
          title: 'Worst case with a 330 Ω, 5 % resistor',
          lines: [
            'USB supply: 4.75 V to 5.25 V',
            'LED VF on the sheet: 1.9 V to 2.3 V',
            'High: (5.25 − 1.9) ÷ (330 × 0.95) = 10.7 mA',
            'Low: (4.75 − 2.3) ÷ (330 × 1.05) = 7.1 mA',
          ],
        },
      },
      { say: 'Between 7 and 11 milliamps, always below the 20 limit. The light will glow a little brighter or dimmer from unit to unit, and no unit is at risk.' },
      { say: 'Last: power in the resistor, I squared times R. At 8.8 milliamps through 330 ohms that is 0.026 watts. A quarter-watt part has ten times the margin.' },
      {
        solve: {
          title: 'Resistor for a red LED',
          prompt: 'A 5 V supply drives a red LED (VF = 1.9 V) at a target of 15 mA. What is the exact series resistance, in ohms? (R = (V supply − VF) ÷ I)',
          answer: 207,
          tolerance: 2,
          unit: 'ohms',
          hints: [
            'The resistor must drop the supply minus the LED’s voltage: 5.0 − 1.9 volts.',
            'R = 3.1 V ÷ 0.015 A.',
          ],
          solution: 'The resistor drops 5.0 − 1.9 = 3.1 V at 15 mA. R = 3.1 ÷ 0.015 = 207 ohms.',
          after: '207 is not a standard value. The next one asks you to round it.',
        },
      },
      {
        solve: {
          title: 'The standard value’s current',
          prompt: 'You pick the standard 220 ohm resistor for the red LED (VF = 1.9 V) on 5 V. What current flows, in mA?',
          answer: 14.1,
          tolerance: 0.1,
          unit: 'mA',
          hints: [
            'The resistor still drops 5.0 − 1.9 = 3.1 V.',
            'I = 3.1 ÷ 220, then turn amps into milliamps.',
          ],
          solution: 'I = 3.1 V ÷ 220 Ω = 0.0141 A = 14.1 mA, just under the 15 mA target.',
          after: '14.1 against a target of 15. Close enough, and gentler on the LED.',
        },
      },
      {
        check: {
          ask: 'At 14 mA through the 220 Ω resistor, P = I²R is about 0.043 W. Which resistor rating is sensible?',
          replies: [
            'A common 1/4 W resistor, with plenty of margin',
            'A 1 W part is the minimum allowed',
            'A 0.01 W part, since 0.043 is almost nothing',
          ],
          right: 0,
          why: 'A 1/4 W resistor is more than five times 0.043 W. A part rated below the power it dissipates would overheat.',
        },
      },
      {
        lab: {
          title: 'Building the indicator on a breadboard',
          at: 0,
          intro: 'Come to the demonstration table. A breadboard holds a 5 V supply, a 330 ohm resistor, the green LED and a meter.',
          steps: [
            {
              do: 'Wire the 5 V supply, 330 Ω and the LED in series',
              see: 'The LED glows. The meter reads 2.1 V across the LED and 2.9 V across the resistor.',
            },
            {
              do: 'Work out the current',
              ask: 'The resistor drops 2.9 V across 330 Ω. What is the current?',
              replies: ['8.8 mA', '2.9 mA', '0.88 A'],
              right: 0,
              why: '2.9 V ÷ 330 Ω = 0.0088 A, which is 8.8 mA. That matches the design.',
            },
            {
              do: 'Swap in a 1 kΩ resistor',
              see: 'The LED is dimmer. Roughly 3 mA flows, since the LED drops a little less than 2.1 V at low current.',
            },
            {
              do: 'Try a 100 Ω resistor in a spare LED',
              ask: 'With 100 Ω, about 29 mA would flow. What does that do?',
              replies: [
                'Nothing: a lower resistor is always better',
                'It pushes about 29 mA, past the 20 mA limit: it ages fast or burns out',
                'It lowers the supply to 1 V',
              ],
              right: 1,
              why: '29 mA is well past the 20 mA absolute maximum. The LED may glow brightly for a moment, then fade or fail early.',
            },
          ],
          record: 'In your own words: why does an LED need a series resistor on a fixed supply?',
          after: 'The resistor sets the current. The LED just takes the voltage it needs.',
        },
      },
      { say: 'Notice the 100 ohm test. The datasheet limit is the line you never cross, even for a quick try. We used a spare LED for that.' },
      {
        say: 'Now the paperwork. Someone else will build this, so write it down: part, value, rating, polarity, and how to test it.',
        board: {
          title: 'Build notes',
          lines: [
            'R1: 330 Ω, 5 %, 1/4 W, in series with D1',
            'D1: green LED, 5 mm, VF 2.1 V at 10 mA, 20 mA max',
            'Polarity: long leg (anode) toward the + side',
            'Test: LED should read about 2.1 V, resistor about 2.9 V',
          ],
        },
      },
      { say: 'Safety is simple. USB’s 5 volts is safe to handle. Keep it that way: never test an LED circuit on mains power, and always add the resistor first.' },
      {
        note: {
          prompt: 'Write the note you would send the customer: the resistor value, the current you expect, and the range you checked.',
          example: 'Use a 330 ohm, 1/4 W resistor in series with the LED. Expect about 9 mA, and between 7 and 11 mA across supply, LED and resistor variation.',
        },
      },
      { pause: PAUSE },
      { say: 'A real design is the equation plus the worst case plus the note. Next, the same mix for a solar panel.' },
    ],
    recap: [
      'Series resistor: R = (supply − VF) ÷ I. Then choose the nearest standard value and recheck the current.',
      'Check worst case: supply range, LED VF range and resistor tolerance. Stay well below the LED’s maximum current.',
      'Resistor power is I²R. Pick a rating several times higher, often a common 1/4 W part.',
      'Write the bill-of-materials line, the polarity and a quick test so someone else can build and check it.',
    ],
    words: [
      { term: 'series resistor', means: 'a resistor in line with an LED, to set its current' },
      { term: 'E12 series', means: 'a standard set of 12 resistor values per decade, with 10 percent steps' },
      { term: 'tolerance', means: 'how far a part’s real value may stray from its label, such as 5 percent' },
      { term: 'bill of materials', means: 'a list of every part in a design, with its value and rating' },
      { term: 'anode', means: 'the LED’s positive lead, usually the longer leg' },
    ],
    homework: {
      deed: 'Design an LED indicator and write the build note',
      how: '1) Pick a supply (a 9 V battery, or a 5 V source in the simulator; never wire loose leads into a USB port or wall adapter) and an LED (red, about 1.9 V at 10 mA, unless its sheet says otherwise). 2) Compute the exact resistor for 10 mA, choose the nearest E12 value (10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82 times 1, 10, 100 …), and recompute the current. 3) Compute the resistor’s power and pick a rating. 4) Write a bill-of-materials line and two lines of build notes. 5) If you have parts and a meter, build it on a breadboard and measure; otherwise simulate it in Falstad’s free circuit simulator. Keep the page or a screenshot.',
      link: 'https://www.falstad.com/circuit/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'semi201-11',
    title: 'On the Job: Sizing a Small Solar System',
    minutes: 14,
    goals: [
      'Read a solar panel’s label and explain what its numbers mean',
      'Estimate a day’s energy from watts, peak sun hours and losses, and adjust for heat',
      'Say what a homeowner needs to hear, including who should do the wiring',
    ],
    steps: [
      {
        say: 'The same p-n junction from lesson 4, now earning money. Today you size a small solar system for a real person.',
        board: {
          title: 'SEMI 201 · Lesson 11: Sizing a solar system',
          lines: [
            'The case: lights and a fan for a garden shed',
            'The panel label: STC, Pmax, Voc, Isc',
            'Peak sun hours, losses and heat',
            'What to tell her, and who does the wiring',
          ],
        },
      },
      { say: 'The case. A homeowner, Ms. Reyes, wants lights and a small fan in her shed, about 300 watt-hours a day. There is no grid connection out there.' },
      { say: 'A panel’s label gives its power under standard test conditions, STC: 1,000 watts per square meter of light, cells at 25 degrees, a set spectrum.' },
      {
        say: 'Real days are never STC. But the label is how every panel gets compared, so learn each line of it.',
        board: {
          title: 'The label (STC)',
          lines: [
            'Pmax: rated power, for example 100 W',
            'Voc: open-circuit voltage, with nothing connected',
            'Isc: short-circuit current',
            'Vmp and Imp: voltage and current at maximum power',
            'Efficiency = Pmax ÷ (1,000 W/m² × panel area)',
          ],
        },
      },
      {
        say: 'Next, the sun. Engineers count a day’s sunshine as peak sun hours: hours at a full 1,000 watts per square meter. A good site may get four.',
      },
      {
        say: 'A free U.S. government tool, PVWatts, gives these numbers for any address and month. Use it for real jobs.',
        board: {
          title: 'Daily energy',
          lines: [
            'Energy (Wh) = Pmax × peak sun hours × system efficiency',
            'System efficiency 0.7 to 0.8: wiring, controller, battery, dust',
            '100 W × 4 h × 0.75 = 300 Wh a day',
            'That just meets the 300 Wh need on a good day',
          ],
        },
      },
      {
        check: {
          ask: 'Why multiply by a system efficiency near 0.75 instead of using the full panel rating?',
          replies: [
            'Because panels only work three quarters of the day',
            'To make the panel look cheaper',
            'Wiring, the charge controller, the battery and dust each lose a little',
          ],
          right: 2,
          why: 'Every step between sunlight and your lamp loses a little. Together they commonly cost 20 to 30 percent of the panel’s energy.',
        },
      },
      {
        say: 'Heat matters too. Hot panels lose power. The label gives a temperature coefficient for Pmax: typically 0.3 to 0.4 percent lost per degree above 25.',
      },
      { say: 'On a sunny day a roof panel’s cells can run 20 degrees or more above the air. So summer output is less than the sunshine alone suggests.' },
      {
        solve: {
          title: 'A day’s energy from a 200 W panel',
          prompt: 'A 200 W panel sits where there are 4 peak sun hours a day. The system efficiency is 0.75. How many watt-hours does it deliver in a day?',
          answer: 600,
          tolerance: 5,
          unit: 'Wh',
          hints: [
            'Energy = panel watts × peak sun hours × system efficiency.',
            '200 × 4 = 800 Wh of full-sun energy. Then multiply by 0.75.',
          ],
          solution: '200 W × 4 h = 800 Wh. Times 0.75 for system losses gives 600 Wh a day.',
          after: 'Twice the shed’s need. That margin is what pays for clouds.',
        },
      },
      {
        solve: {
          title: 'The same panel on a hot day',
          prompt: 'The 200 W panel’s label says Pmax falls 0.35 % per °C above 25 °C. The cells reach 55 °C. How many watts does it make at that moment, in full sun?',
          answer: 179,
          tolerance: 1,
          unit: 'watts',
          hints: [
            'The cells are 55 − 25 = 30 °C above the test temperature. The loss is 30 × 0.35 %.',
            'Loss = 10.5 %. Output = 200 × (1 − 0.105).',
          ],
          solution: '55 − 25 = 30 °C. Loss = 30 × 0.35 % = 10.5 %. Output = 200 × 0.895 = 179 W.',
          after: 'Hot panels give about a tenth less. Cool, windy sites do better.',
        },
      },
      {
        check: {
          ask: 'The shed needs 300 Wh a day, and a 100 W panel just meets it on a good day. Which choice would you recommend?',
          replies: [
            'The 100 W: it exactly meets the need',
            'A 200 W panel: it covers clouds, winter and aging with margin',
            'A 20 W panel: the shed needs very little',
          ],
          right: 1,
          why: 'A system sized to exactly meet the need fails on the first cloudy week. A 200 W panel gives margin for weather, dirt and aging.',
        },
      },
      {
        lab: {
          title: 'A small cell’s curve under a lamp',
          at: 0,
          intro: 'Come to the demonstration table. A small silicon cell sits under a steady lamp with a meter, and a set of load resistors beside it.',
          steps: [
            {
              do: 'Short the cell and read the current',
              see: 'The short-circuit current, Isc, is 30 mA. No voltage, no power.',
            },
            {
              do: 'Disconnect everything and read the voltage',
              see: 'The open-circuit voltage, Voc, is 0.60 V: right in the range lesson 4 gave for one silicon cell. No current, no power.',
            },
            {
              do: 'Try loads of 10, 20 and 100 ohms',
              see: '10 Ω: 0.29 V and 29 mA, 8.4 mW. 20 Ω: 0.50 V and 25 mA, 12.5 mW. 100 Ω: 0.58 V and 5.8 mA, 3.4 mW.',
            },
            {
              do: 'Find the best load',
              ask: 'Which of the three loads draws the most power from the cell?',
              replies: ['10 Ω', '20 Ω', '100 Ω'],
              right: 1,
              why: 'Power is V × I. 20 Ω gives 12.5 mW, more than 8.4 or 3.4. The best load sits between short and open circuit.',
            },
            {
              do: 'Compute the fill factor, Pmax ÷ (Voc × Isc)',
              ask: 'The best power is 12.5 mW, with Voc 0.60 V and Isc 30 mA. What is the fill factor?',
              replies: ['0.69', '1.45', '0.42'],
              right: 0,
              why: 'Voc × Isc = 0.60 × 30 = 18 mW. 12.5 ÷ 18 = 0.69. It is below 1 because the curve is rounded, not square.',
            },
          ],
          record: 'In your own words: why does a solar cell make no power at short circuit or at open circuit?',
          after: 'Power peaks in between. A charge controller hunts for that point all day.',
        },
      },
      { say: 'Real solar controllers do exactly that. They keep the panel at its maximum power point as the light changes. It is called MPPT.' },
      {
        say: 'A word on safety. A small battery can deliver huge current into a short, so real systems put a fuse beside the battery. It is standard practice.',
      },
      {
        check: {
          ask: 'Ms. Reyes asks who should mount the panel on her roof and connect it to her house’s wiring. What is the right advice?',
          replies: [
            'She can follow a video: it is only a few wires',
            'A licensed electrician or installer, with a permit where required',
            'Nobody: it is not allowed',
          ],
          right: 1,
          why: 'Roof work is a fall risk, and wiring to a building is regulated for fire and shock safety. In the U.S. it often needs a permit: check your area.',
        },
      },
      {
        say: 'Now the message to her. Lead with the recommendation, give the expected energy with its assumptions, and say who does the dangerous part.',
        board: {
          title: 'What you tell her',
          lines: [
            'Recommend a 200 W panel, a charge controller, a 12 V battery',
            'Expect about 600 Wh on a good day at 4 peak sun hours',
            'Winter and clouds give less: check PVWatts for your months',
            'Roof mounting and house wiring: hire a licensed installer',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the two sentences you would give Ms. Reyes: what you recommend, and the assumptions behind the energy number.',
          example: 'I recommend a 200 W panel with a charge controller and battery. That gives about 600 Wh on a good day, assuming 4 peak sun hours and 75 percent system efficiency.',
        },
      },
      { pause: PAUSE },
      { say: 'The junction on your board is the junction on her roof. Next, a quality case from inside the fab.' },
    ],
    recap: [
      'A panel label states Pmax, Voc and Isc under standard test conditions: 1,000 W/m² at 25 °C.',
      'Daily energy is about Pmax × peak sun hours × system efficiency of 0.7 to 0.8.',
      'Heat lowers output by about 0.3 to 0.4 percent per °C above 25. Check the label.',
      'Size with margin for clouds and aging, and leave roof work and house wiring to a licensed installer.',
    ],
    words: [
      { term: 'STC', means: 'standard test conditions: 1,000 W/m², 25 °C cell, a set spectrum, used for panel ratings' },
      { term: 'peak sun hours', means: 'a day’s sunshine counted as hours at a full 1,000 W/m²' },
      { term: 'Voc and Isc', means: 'open-circuit voltage and short-circuit current of a cell or panel' },
      { term: 'fill factor', means: 'maximum power divided by Voc × Isc: how square the cell’s curve is' },
      { term: 'MPPT', means: 'maximum power point tracking: a controller that keeps a panel at its best power' },
      { term: 'temperature coefficient', means: 'the percent change in power per degree, usually negative for solar panels' },
    ],
    homework: {
      deed: 'Size a small solar system for a real load in your own life',
      how: '1) Pick a small load you use, such as a phone charger, a lamp or a router. Find its watts on its label, and estimate its hours a day. Multiply to get watt-hours a day. 2) Look up your area’s peak sun hours with PVWatts (free). 3) Compute the panel watts needed: Wh ÷ (peak sun hours × 0.75), then add 50 percent margin. 4) Write three sentences: the panel size, your assumptions, and who should do any wiring. This is paper work only: do not build or connect anything to your home.',
      link: 'https://pvwatts.nrel.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'semi201-12',
    title: 'On the Job: Qualifying a Doped Layer',
    minutes: 14,
    goals: [
      'Turn four-point-probe readings into sheet resistance and compare them with a spec',
      'Relate sheet resistance to resistivity and layer depth',
      'Report a measurement honestly, including a failure',
    ],
    steps: [
      {
        say: 'Last case of the unit, and it is a fab case: a doped layer, five wafers, a spec and a deadline. Doping is only useful if you can measure it.',
        board: {
          title: 'SEMI 201 · Lesson 12: Qualifying a doped layer',
          lines: [
            'The case: five wafers from an implant lot',
            'Four-point probe: Rs = 4.532 × V ÷ I',
            'Spec limits, pass or fail, and honest reporting',
            'Result: a message to the process engineer',
          ],
        },
      },
      { say: 'The case. Mireille, the process technician, has lot 4417, a boron-doped layer on five wafers. Spec: 90 to 110 ohms per square. Report by end of shift.' },
      { say: 'Ohms per square is a layer’s resistance with no size in it. A square of any size, edge to edge, has the same resistance if the layer is the same.' },
      {
        say: 'That is because a bigger square is wider but also longer, and the two cancel. It depends only on resistivity and layer thickness.',
        board: {
          title: 'Sheet resistance',
          lines: [
            'Rs = ρ ÷ t   (ρ resistivity, t layer thickness)',
            'Unit: ohms per square (Ω/sq)',
            'The other way: ρ = Rs × t',
            'Example: Rs = 100 Ω/sq, t = 0.5 µm = 5 × 10⁻⁵ cm',
            'ρ = 100 × 5 × 10⁻⁵ = 0.005 ohm-cm',
          ],
        },
      },
      { say: 'To measure it you use the four-point probe from the station. Four needles in a line. The outer two push current. The inner two read the voltage.' },
      {
        say: 'The voltmeter draws almost no current, so the needles’ contact resistance drops out of the reading. That is the whole reason for four probes.',
        board: {
          title: 'The four-point probe',
          lines: [
            'Outer needles: force a known current I',
            'Inner needles: read voltage V, with almost no current',
            'Contact resistance does not enter the reading',
            'Thin layer on a large wafer: Rs = 4.532 × V ÷ I',
          ],
        },
      },
      {
        check: {
          ask: 'Why use four probes to measure a layer, instead of two?',
          replies: [
            'Two probes cannot measure voltage',
            'With two probes, the contact resistance would add into the reading',
            'Four probes are cheaper than two',
          ],
          right: 1,
          why: 'With two needles the same contacts carry the current and sense the voltage, so their resistance is part of the answer. Separating the jobs removes it.',
        },
      },
      {
        solve: {
          title: 'Sheet resistance from a reading',
          prompt: 'A four-point probe forces 1.000 mA and reads 23.0 mV on a thin boron layer. What is the sheet resistance, in ohms per square? (Rs = 4.532 × V ÷ I)',
          answer: 104.2,
          tolerance: 0.5,
          unit: 'Ω/sq',
          hints: [
            'First V ÷ I: 0.0230 V ÷ 0.001 A = 23.0 ohms.',
            'Now multiply by 4.532.',
          ],
          solution: 'V ÷ I = 0.0230 ÷ 0.001 = 23.0 Ω. Rs = 4.532 × 23.0 = 104.2 Ω/sq.',
          after: 'Inside the 90 to 110 window. Now do it for the whole lot.',
        },
      },
      {
        say: 'Here are Mireille’s five readings, one at the center of each wafer, all at 1.000 milliamp. Convert each to sheet resistance.',
        board: {
          title: 'Lot 4417: spec 90 to 110 Ω/sq',
          lines: [
            'W1: 22.1 mV gives 100.2 Ω/sq',
            'W2: 21.5 mV gives 97.4 Ω/sq',
            'W3: 23.6 mV gives 107.0 Ω/sq',
            'W4: 25.9 mV gives 117.4 Ω/sq',
            'W5: 21.9 mV gives 99.3 Ω/sq',
          ],
        },
      },
      {
        check: {
          ask: 'Using the lot 4417 results and the spec of 90 to 110 Ω/sq, which wafers meet it?',
          replies: [
            'All five: the average is inside the spec',
            'Only W1 and W5, which are nearest 100',
            'All but W4, which is above the 110 limit',
          ],
          right: 2,
          why: 'Each wafer is held to the spec, not the average. W4 at 117.4 is over 110, and the other four are inside the window.',
        },
      },
      { say: 'Mireille hands you the lot traveler, the paper that follows the wafers through the fab. Your readings go on it, signed and dated.' },
      {
        say: 'A high sheet resistance means less dopant went in, or it went in shallower. That is a clue for Mireille. You report it. You do not decide to scrap.',
      },
      {
        lab: {
          title: 'The four-point probe on wafer 4',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has wafer 4 on the stage with the four-point probe lowered, ready to take a reading.',
          steps: [
            {
              do: 'Land the probe at the center and force 1.000 mA',
              see: 'The meter shows 25.9 mV between the inner needles.',
            },
            {
              do: 'Compute the sheet resistance',
              ask: 'V is 25.9 mV at 1.000 mA. What is Rs, using 4.532 × V ÷ I?',
              replies: ['117 Ω/sq', '25.9 Ω/sq', '5.7 Ω/sq'],
              right: 0,
              why: 'V ÷ I = 25.9 Ω. Times 4.532 is 117.4 Ω/sq. Multiplying by the geometry factor is the step people forget.',
            },
            {
              do: 'Move the probe close to the wafer’s edge',
              see: 'The reading climbs to 28 mV. Near the edge, the current has less wafer to spread into.',
            },
            {
              do: 'Decide what to report',
              ask: 'The edge reads higher than the center. What do you report?',
              replies: [
                'The center reading, with the probe position written down',
                'Whichever reading is closer to the spec',
                'The average of center and edge, without saying so',
              ],
              right: 0,
              why: 'The standard reading is at the center, with the position recorded. Picking a convenient number, or hiding the method, makes the record worthless.',
            },
          ],
          record: 'In your own words: why does a measurement record include the current, units and probe position?',
          after: 'A number without its conditions is only a rumor. Record all of them.',
        },
      },
      {
        say: 'Here is how a trustworthy report reads. It is short, it names what was measured and how, and it does not hide the failure.',
        board: {
          title: 'Honest reporting',
          lines: [
            'Report what you measured, not what was hoped',
            'Units, current, probe position, date, your name',
            'Out of spec is information, not a failure of you',
            'Never edit a number to pass: re-measure, and keep both',
          ],
        },
      },
      {
        say: 'In a fab this matters far beyond manners. A faked reading can send bad chips into a car or a medical device. That is why records are signed.',
      },
      {
        solve: {
          title: 'Resistivity of the layer',
          prompt: 'A layer has a sheet resistance of 100 Ω/sq and is 0.5 µm deep (5 × 10⁻⁵ cm). What is its average resistivity, in ohm-cm? (ρ = Rs × t)',
          answer: 0.005,
          tolerance: 0.0002,
          unit: 'ohm-cm',
          hints: [
            'Resistivity is sheet resistance times thickness, in centimeters.',
            '100 × 5 × 10⁻⁵.',
          ],
          solution: 'ρ = Rs × t = 100 × 5 × 10⁻⁵ cm = 0.005 ohm-cm.',
          after: 'A rough average: doping really falls off with depth, but this is the standard shortcut.',
        },
      },
      {
        check: {
          ask: 'The five sheet resistances were 100.2, 97.4, 107.0, 117.4 and 99.3. Which message to Mireille is best?',
          replies: [
            'The lot passes: the average, 104.3, is inside the spec',
            'W4 was a bad reading, so I kept re-measuring until it passed',
            'W4 reads 117.4, over the 110 limit. The other four pass. I recommend holding the lot',
          ],
          right: 2,
          why: 'It states the fact, the numbers and a recommendation, and leaves the decision to the engineer. The others hide the failure.',
        },
      },
      {
        note: {
          prompt: 'Write your three-line message to Mireille: what you measured, what failed, and what you recommend.',
          example: 'Five wafers measured at center, 1.000 mA, today. Four pass 90 to 110 Ω/sq; W4 reads 117.4. I recommend holding the lot for your review.',
        },
      },
      { pause: PAUSE },
      { say: 'Unit three is done: you have chosen a part, designed a circuit, sized a panel and qualified a layer. Unit four is your own project.' },
    ],
    recap: [
      'Sheet resistance Rs = ρ ÷ t is in ohms per square. A four-point probe measures it as Rs = 4.532 × V ÷ I on a thin layer.',
      'Four probes cancel contact resistance, because the voltage needles carry almost no current.',
      'Each wafer is held to the spec window on its own, and ρ = Rs × t gives a layer’s average resistivity.',
      'Report honestly: units, current, position, the failure and a recommendation, never an edited number.',
    ],
    words: [
      { term: 'sheet resistance', means: 'a thin layer’s resistance per square, in ohms per square' },
      { term: 'four-point probe', means: 'an instrument with four needles that measures layers without contact error' },
      { term: 'spec', means: 'the limits a measurement must fall within for a part or wafer to pass' },
      { term: 'implant', means: 'shooting dopant atoms into a wafer to make a doped layer' },
      { term: 'lot', means: 'a batch of wafers processed together' },
    ],
    homework: {
      deed: 'Convert a set of probe readings to sheet resistance and write a report',
      how: '1) Take these readings, all at 1.000 mA: 20.8, 22.4, 23.9, 21.1 and 26.3 mV. 2) In a spreadsheet, compute Rs = 4.532 × V ÷ I for each, in ohms per square. 3) Compare each to a spec of 90 to 110 Ω/sq and mark pass or fail. 4) Write a three-line message to a process engineer: what you measured, what failed, what you recommend. (Expect one failure.) Save the sheet and the message.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'semi201-13',
    title: 'Project Plan: Measure Your Own Diodes',
    minutes: 13,
    goals: [
      'Write a clear question and a prediction before measuring',
      'Design a safe resistor-ladder circuit and a data table',
      'Predict the currents and voltages you should see',
    ],
    steps: [
      {
        say: 'Unit four is yours. One project, four sittings, done at home and kept. By the end you will have measured how a real diode behaves.',
        board: {
          title: 'SEMI 201 · Lesson 13: Plan your project',
          lines: [
            'The project: the voltage–current curve of real diodes',
            'Today: question, prediction, circuit, table, safety',
            'Next: measure, then check, then finish and show',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: 'The project in one line: measure voltage against current for a silicon diode and two LEDs over three decades of current, with a battery and resistors.' },
      { say: 'It costs under ten dollars. If you have no parts, you can run the same project in a free circuit simulator. Either way you do the same thinking.' },
      {
        say: 'Here is the shopping list. Every part is common and cheap. A resistor kit gives you the ladder.',
        board: {
          title: 'Parts',
          lines: [
            'A 9 V battery with a clip, and a multimeter',
            'One small silicon diode (1N4148 or 1N4001)',
            'Two LEDs: red, and another color',
            'Resistors: 1 MΩ, 100 kΩ, 10 kΩ, 1 kΩ, 470 Ω',
            'A breadboard and jumper wires (or Falstad)',
          ],
        },
      },
      { say: 'A good project starts with a question you can answer with numbers. Ours: how much more voltage does a diode need for each tenfold rise in current?' },
      {
        say: 'And write your prediction first, with its reasoning. Predicting before measuring is how you find out if you understood anything.',
        board: {
          title: 'Question and prediction',
          lines: [
            'Question: volts per tenfold rise in current?',
            'Ideal diode: 60 mV per decade (n = 1)',
            'Real diodes: n from 1 to 2, so 60 to 120 mV per decade',
            'Silicon: about 0.4 V at 10 µA and 0.6 V at 1 mA',
            'LEDs: higher voltages, because their gaps are wider',
          ],
        },
      },
      {
        check: {
          ask: 'What makes a prediction useful in a project like this?',
          replies: [
            'It is written down before measuring, with the reasoning behind it',
            'It is copied from your results afterward',
            'You skip it: only the measurements matter',
          ],
          right: 0,
          why: 'A prediction made before you see data can be wrong, and the gap teaches you something. One written afterward just agrees with you.',
        },
      },
      { say: 'The method is a resistor ladder. A big resistor from a 9 volt battery gives microamps. A small one gives milliamps. Five resistors span three decades.' },
      {
        say: 'You measure three things and compute the current. Never trust the label on a resistor: measure it with the meter, out of the circuit.',
        board: {
          title: 'The circuit and the formula',
          lines: [
            'Battery + → resistor R → diode → battery −',
            'Measure R with the meter, alone, in ohms',
            'In circuit: measure Vs (battery) and Vd (diode)',
            'I = (Vs − Vd) ÷ R',
            'About 8 µA with 1 MΩ, up to about 17 mA with 470 Ω',
          ],
        },
      },
      {
        check: {
          ask: 'Why compute I = (Vs − Vd) ÷ R, instead of putting the meter across the 1 MΩ resistor and dividing?',
          replies: [
            'The meter cannot read across a resistor at all',
            'It would make the diode run backward',
            'A meter across a large resistor shares its current and skews the result',
          ],
          right: 2,
          why: 'A typical meter has about 10 MΩ input resistance. Across 1 MΩ it takes roughly a tenth of the current, so the division is about 10 percent off.',
        },
      },
      {
        solve: {
          title: 'Expected current with 100 kΩ',
          prompt: 'The battery reads 9.0 V and you expect the diode to drop about 0.50 V when 100 kΩ is in series. What current, in µA, do you predict? (I = (Vs − Vd) ÷ R)',
          answer: 85,
          tolerance: 1,
          unit: 'µA',
          hints: [
            'The resistor drops the battery minus the diode: 9.0 − 0.50 = 8.5 V.',
            'I = 8.5 ÷ 100,000 A. Turn amps into microamps.',
          ],
          solution: 'The resistor drops 9.0 − 0.50 = 8.5 V. I = 8.5 ÷ 100,000 = 0.000085 A = 85 µA.',
          after: 'About 85 microamps. A hundredfold smaller resistor gives about a hundredfold more.',
        },
      },
      { say: 'Safety first, then the plan. This project is low voltage and safe, but there are three real ways to get it wrong, and I want you to know them.' },
      {
        say: 'Read the board. The last item is the one that surprises people: a meter with its leads in the current socket is a short circuit across anything.',
        board: {
          title: 'Safety checklist',
          lines: [
            'Low voltage only: a 9 V battery. No mains power, ever',
            'A resistor in series with every diode and LED, always',
            'Never short the battery with a wire or a loose coin',
            'Meter on DC volts, leads in the voltage socket',
          ],
        },
      },
      {
        solve: {
          title: 'The size of the effect',
          prompt: 'Your currents will run from 8.6 µA (1 MΩ) to 8.6 mA (1 kΩ): three decades. If the diode’s n is 1.5, how many volts more does it show at the top? (ΔV = n × 0.0596 V × decades)',
          answer: 0.268,
          tolerance: 0.005,
          unit: 'V',
          hints: [
            'Each decade of current adds n × 59.6 mV. Here n = 1.5.',
            'ΔV = 1.5 × 0.0596 × 3.',
          ],
          solution: 'Per decade: 1.5 × 59.6 mV = 89.4 mV. Three decades: 3 × 89.4 = 268 mV, or 0.268 V.',
          after: 'About a quarter of a volt: easy to see on a cheap multimeter.',
        },
      },
      {
        lab: {
          title: 'A dry run on the breadboard',
          at: 0,
          intro: 'Come to the demonstration table. A breadboard holds a battery, one resistor and the silicon diode, with a meter beside it.',
          steps: [
            {
              do: 'Measure the resistor alone, in ohms',
              see: 'The meter reads 98.6 kΩ. The label said 100 kΩ, 5 percent: this one is inside it, and you will use 98.6.',
            },
            {
              do: 'Wire the circuit and read Vs and Vd',
              ask: 'Vs is 8.94 V and Vd is 0.512 V. What is I = (Vs − Vd) ÷ R with R = 98.6 kΩ?',
              replies: ['85 µA', '8.4 µA', '0.85 mA'],
              right: 0,
              why: '8.94 − 0.512 = 8.428 V. 8.428 ÷ 98,600 = 85.5 µA. Dropping a decimal place is the slip to watch.',
            },
            {
              do: 'Turn the diode around and read it again',
              see: 'The meter across the diode reads 8.94 V, nearly the whole battery. The diode blocks, so almost no current flows.',
            },
            {
              do: 'Plan the data table',
              ask: 'Which columns will the table need for each reading?',
              replies: [
                'R (measured), Vs, Vd, I, and log₁₀ of I',
                'Only the diode voltage',
                'Only the current',
              ],
              right: 0,
              why: 'Each column feeds the next: R, Vs and Vd give I, and log₁₀ I is what you will plot. Skip one and the later steps stall.',
            },
          ],
          record: 'In your own words: what is the question your project answers, and what do you predict?',
          after: 'That one row is your whole method. Repeat it for each resistor and each device.',
        },
      },
      {
        say: 'Design the table before you build. Columns for each quantity with units, a row per resistor, and spare space for the date and room temperature.',
      },
      {
        say: 'Plan to run each device twice. Two runs show your scatter, and scatter is what tells you how much to trust the answer.',
      },
      {
        note: {
          prompt: 'Write your project question and your prediction in two sentences.',
          example: 'How many millivolts does my diode need for each tenfold rise in current? I predict about 100 mV per decade, between ideal and twice ideal.',
        },
      },
      { pause: PAUSE },
      { say: 'Your plan is your homework. Next lesson you build it and take the data.' },
    ],
    recap: [
      'The project: measure voltage against current for a silicon diode and two LEDs over three decades, with a resistor ladder.',
      'Write the question and a prediction before you measure. Ideal is 60 mV per decade, real diodes 60 to 120.',
      'Measure each resistor, then Vs and Vd, and compute I = (Vs − Vd) ÷ R. Do not put the meter across a large resistor.',
      'Stay safe: a 9 V battery only, a resistor in series, no shorts, and the meter’s leads in the voltage socket.',
    ],
    words: [
      { term: 'resistor ladder', means: 'a set of resistors swapped in turn to step the current by factors of ten' },
      { term: 'prediction', means: 'an expected result written down before measuring' },
      { term: 'meter loading', means: 'a meter changing the circuit because it draws a little current itself' },
      { term: 'ideality factor', means: 'n, a number from 1 to 2 or more that says how steeply a diode’s current grows' },
      { term: 'decade', means: 'a tenfold change, as in a decade of current' },
    ],
    homework: {
      deed: 'Write a one-page project plan and gather your parts',
      how: '1) Write your project question and prediction in two sentences. 2) Draw the circuit (battery, R, diode) and label Vs, Vd and R. 3) Make a data table with columns: device, R measured, Vs, Vd, I, log₁₀ I, date and room temperature. 4) Copy the safety checklist from the board onto your page. 5) Gather the parts, or open Falstad’s free simulator and build the circuit there. If you cannot buy parts, a simulator run is a real project too. Keep the page, you will use it next lesson.',
      link: 'https://www.falstad.com/circuit/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'semi201-14',
    title: 'Project Build: Take the Measurements',
    minutes: 13,
    goals: [
      'Take the readings in a careful order and keep every number with its unit',
      'Compute the current for each row and the voltage per decade',
      'Avoid the errors that come from heat and from the meter itself',
    ],
    steps: [
      {
        say: 'Today you do the work. Careful measuring is mostly habit, so let me walk you through the habits first.',
        board: {
          title: 'SEMI 201 · Lesson 14: Take the measurements',
          lines: [
            'Measure each resistor alone first',
            'Battery voltage and diode voltage, every time',
            'Let readings settle. Keep fingers off the diode',
            'Compute I and log₁₀ I for each row',
          ],
        },
      },
      { say: 'First measure every resistor with the meter on ohms, out of the circuit. A 5 percent resistor can be off by 5, and that error goes into every point.' },
      {
        say: 'Then the readings themselves, in a fixed order, so you never skip one. Write each down as you take it, not afterward.',
        board: {
          title: 'Measurement order',
          lines: [
            '1. Meter on ohms: measure each resistor, alone',
            '2. Meter on DC volts, leads in the voltage socket',
            '3. Wire battery, R and the diode',
            '4. Read Vd, then Vs, in the circuit',
            '5. Wait for the digits to settle. Write both down',
          ],
        },
      },
      { say: 'Measure Vs in the circuit, with the current flowing. A battery’s voltage sags a little under load, and the sagged number is the one that counts.' },
      { say: 'Write each number the moment you read it, on paper or in the spreadsheet. A number kept in your head until later is a number you will get wrong.' },
      { say: 'Next, a quiet error. A diode’s voltage falls about 2 millivolts for every degree it warms. Holding it in warm fingers will change your reading.' },
      {
        say: 'Ten degrees warmer is 20 millivolts lower. On a 100 millivolt per decade line, that is a fifth of a decade of error from one pinch.',
        board: {
          title: 'Temperature',
          lines: [
            'Forward voltage falls about 2 mV per °C',
            'Warm fingers: +10 °C, so about −20 mV',
            'Same current, different voltage: a false point',
            'Let parts sit at room temperature, and note it',
          ],
        },
      },
      {
        check: {
          ask: 'You hold the diode in warm fingers while reading Vd at a fixed current. What happens to the reading?',
          replies: [
            'It rises, because the diode has more energy',
            'It falls by a few tens of millivolts',
            'It does not change',
          ],
          right: 1,
          why: 'A warmer diode needs less voltage for the same current, about 2 mV less per degree. Fingers can add 10 degrees, so the reading drops about 20 mV.',
        },
      },
      {
        say: 'A worked row. R measured 98.6 kilohms, battery 8.94 volts, diode 0.512 volts. Subtract, divide, and write the unit.',
        board: {
          title: 'Worked row: the 100 kΩ resistor',
          lines: [
            'R = 98.6 kΩ (measured), Vs = 8.94 V, Vd = 0.512 V',
            'I = (8.94 − 0.512) ÷ 98,600 = 8.428 ÷ 98,600',
            'I = 85.5 µA',
            'log₁₀(85.5) = 1.93 (current in µA)',
            'Always write the unit: 85.5 µA, not 85.5',
          ],
        },
      },
      {
        solve: {
          title: 'Compute your next row',
          prompt: 'The 10 kΩ resistor measures 9.87 kΩ. In circuit, Vs = 8.91 V and Vd = 0.612 V. What current flows, in mA? (I = (Vs − Vd) ÷ R)',
          answer: 0.841,
          tolerance: 0.005,
          unit: 'mA',
          hints: [
            'Subtract: 8.91 − 0.612 = 8.298 V across the resistor.',
            'Divide by 9,870 ohms, then turn amps into milliamps.',
          ],
          solution: 'I = (8.91 − 0.612) ÷ 9,870 = 8.298 ÷ 9,870 = 0.000841 A = 0.841 mA.',
          after: 'Almost exactly ten times the last row. The ladder is working.',
        },
      },
      {
        solve: {
          title: 'Volts per decade from two rows',
          prompt: 'Row 1: 85.5 µA at 0.512 V. Row 2: 841 µA at 0.612 V. The currents differ by a factor 9.84, which is 0.993 decades. How many mV per decade is that?',
          answer: 101,
          tolerance: 2,
          unit: 'mV per decade',
          hints: [
            'The voltage changed by 0.612 − 0.512 = 0.100 V, which is 100 mV.',
            'Divide by the number of decades, 0.993.',
          ],
          solution: 'ΔV = 100 mV over 0.993 decades. 100 ÷ 0.993 = 100.7, about 101 mV per decade.',
          after: 'That is n of about 1.7. Between ideal and double, as predicted.',
        },
      },
      {
        check: {
          ask: 'The meter reads the resistor at 98.6 kΩ but its label says 100 kΩ. Which value goes in the current formula?',
          replies: [
            'The label: it is the maker’s official value',
            'The measured 98.6 kΩ',
            'Their average, 99.3 kΩ',
          ],
          right: 1,
          why: 'The label is only good to its tolerance, usually 5 percent. The measured value is the one the current really passed through.',
        },
      },
      {
        lab: {
          title: 'Heat and the meter, in practice',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has the same diode, in the same circuit, with a meter ready for two experiments.',
          steps: [
            {
              do: 'Read Vd at 85 µA with the diode at room temperature',
              see: 'The meter settles at 0.512 V and stays there.',
            },
            {
              do: 'Pinch the diode in warm fingers for 30 seconds',
              ask: 'The reading drifts down to about 0.49 V. Why?',
              replies: [
                'Warmer silicon needs less voltage for the same current',
                'The fingers add a small voltage',
                'The meter is drifting by itself',
              ],
              right: 0,
              why: 'Heat raises the carrier density, so the same current needs less forward voltage. About 2 mV per degree: this is a real effect, not noise.',
            },
            {
              do: 'Put the meter across the 1 MΩ resistor',
              see: 'It reads 8.55 V. But the meter’s 10 MΩ input takes roughly a tenth of the current, so 8.55 ÷ 1 MΩ would understate it.',
            },
            {
              do: 'Pick the accurate method',
              ask: 'How do you find a current near 9 µA accurately?',
              replies: [
                'Measure Vs and Vd and compute (Vs − Vd) ÷ R',
                'Divide the meter’s reading across R by the label',
                'Put the meter in its 10 A current range',
              ],
              right: 0,
              why: 'Measuring Vs and Vd leaves the circuit alone, and R was measured separately. The 10 A range would be a poor fit for microamps.',
            },
          ],
          record: 'In your own words: name two ways your measurement could mislead you, and how you avoid each.',
          after: 'Know the two traps, heat and loading, and your table can be trusted.',
        },
      },
      { say: 'Run all five resistors for the silicon diode, then the LEDs. A big resistor may leave an LED dark. That is data too, so write it down.' },
      { say: 'Keep connections firm. A loose jumper wire on the breadboard makes a reading that wanders, and you will wrongly blame the diode.' },
      { say: 'Then repeat the whole run, same order, an hour later or the next day. If your two runs agree, you know the method is steady.' },
      {
        check: {
          ask: 'A table column headed I holds 85.5, 0.841 and 8.3 with no units. What is wrong?',
          replies: [
            'Nothing: all the numbers are plain',
            'It should be in volts',
            'Without units the scales mix, so 85.5 µA and 0.841 mA look alike',
          ],
          right: 2,
          why: '85.5 µA is 0.0855 mA. A bare column hides which row is in µA and which in mA. Put the unit in the heading, or in every cell.',
        },
      },
      {
        note: {
          prompt: 'Copy your first complete row: R, Vs, Vd and the current with its unit.',
          example: 'R = 98.6 kΩ, Vs = 8.94 V, Vd = 0.512 V, I = 85.5 µA.',
        },
      },
      { pause: PAUSE },
      { say: 'Your numbers come first. Next lesson turns them into a graph and tells you how far to trust them.' },
    ],
    recap: [
      'Measure each resistor alone, then Vs and Vd in the circuit, and write each number down as you take it.',
      'Compute I = (Vs − Vd) ÷ R with the measured R. Keep units: µA and mA are different scales.',
      'Voltage per decade between two rows is ΔV ÷ log₁₀(I2 ÷ I1). A value near 100 mV means n near 1.7.',
      'Heat (about −2 mV per °C) and meter loading are the two quiet errors. Keep fingers off and avoid dividing a reading across a big R.',
    ],
    words: [
      { term: 'data table', means: 'a list of every reading, with its unit and conditions' },
      { term: 'settle', means: 'to wait until a reading stops changing' },
      { term: 'room temperature', means: 'about 20 to 25 °C, which should be noted with the data' },
      { term: 'scatter', means: 'how much repeat measurements differ from each other' },
    ],
    homework: {
      deed: 'Take your readings and fill the data table',
      how: '1) Measure all five resistors with your meter and write each value. 2) For the silicon diode, in order from 1 MΩ to 470 Ω, measure Vs and Vd in the circuit and compute I. 3) Repeat for your two LEDs (a large resistor may leave an LED dark: record Vd anyway). 4) Run the silicon diode a second time as a repeat. 5) Photograph your setup and your filled table. If you only have the simulator, read the same voltages from it and fill the same table.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'semi201-15',
    title: 'Project Check: Plot, Fit and Find the Error',
    minutes: 13,
    goals: [
      'Plot current on a log scale against voltage and read the slope',
      'Turn the slope into an ideality factor n',
      'Rank the errors in millivolts and decide what to improve',
    ],
    steps: [
      {
        say: 'You have a table. Numbers in a table sit there. A graph tells you whether they make sense, so today we plot, fit and hunt for mistakes.',
        board: {
          title: 'SEMI 201 · Lesson 15: Check and improve',
          lines: [
            'Plot current (log scale) against voltage',
            'The slope gives n: volts per decade ÷ 0.0596',
            'An error budget: turn each error into millivolts',
            'Fix the biggest error first, then re-run',
          ],
        },
      },
      {
        say: 'Put the diode voltage on the horizontal axis and the current on a logarithmic vertical axis. A spreadsheet does this with a scatter chart.',
        board: {
          title: 'The semi-log plot',
          lines: [
            'x: diode voltage in volts (linear)',
            'y: current in amps (log scale)',
            'A straight line means current is exponential in voltage',
            'Slope: volts per decade of current',
            'n = (volts per decade) ÷ 0.0596',
          ],
        },
      },
      {
        check: {
          ask: 'Your points lie on a straight line on the semi-log chart. What does that tell you?',
          replies: [
            'The current grows exponentially with the voltage',
            'The current grows in proportion to the voltage',
            'The voltage is constant',
          ],
          right: 0,
          why: 'A straight line on a log axis means a constant number of decades per volt, which is exponential growth. That is the diode equation.',
        },
      },
      { say: 'The ideal diode gives 59.6 millivolts per decade at room temperature. Divide your slope by that to get n. Between 1 and 2 is typical for silicon.' },
      {
        solve: {
          title: 'The ideality factor',
          prompt: 'Your plot shows 100 mV per decade of current. What is the ideality factor n? Use n = (mV per decade) ÷ 59.6.',
          answer: 1.68,
          tolerance: 0.03,
          hints: [
            'n is how many times steeper your line is than the ideal 59.6 mV.',
            'n = 100 ÷ 59.6.',
          ],
          solution: 'n = 100 mV ÷ 59.6 mV = 1.68. Your diode is about 1.7 times steeper than ideal.',
          after: 'That is common for a small silicon diode at these currents.',
        },
      },
      { say: 'Check the straight part by eye. If your points zigzag around the line rather than lying on it, suspect a loose wire or a reading taken too soon.' },
      {
        say: 'Here is an example data set. The first three points fall on a straight line. The fourth, at the highest current, does not.',
        board: {
          title: 'Example data',
          lines: [
            '8.6 µA at 0.411 V',
            '85 µA at 0.512 V',
            '0.84 mA at 0.612 V',
            '8.3 mA at 0.738 V',
            'The last point sits above the line',
          ],
        },
      },
      {
        check: {
          ask: 'In the example, the 8.3 mA point sits above the straight line through the other three. What is the most likely cause?',
          replies: [
            'The measurement was wrong and should be thrown away unseen',
            'The diode’s own internal resistance adds voltage at high current',
            'The battery is nearly flat',
          ],
          right: 1,
          why: 'Every real diode has a few ohms of internal resistance. At 8 mA that adds a few tens of millivolts (3 Ω × 8.3 mA is about 25 mV) and bends the line up.',
        },
      },
      { say: 'Do not drop that fourth point from your table. Keep it, mark it, and fit your line through the points that agree.' },
      { say: 'So fit the line through the clean decades, and report the bend instead of hiding it. A point that disagrees is information.' },
      {
        say: 'Next, an error budget. Every error moves a point sideways on your chart. Turn each into millivolts and you can compare them fairly.',
        board: {
          title: 'Error budget (line of 100 mV per decade)',
          lines: [
            'Resistor label 5 % (if not measured): 2 mV',
            'Meter across a big R, 10 %: 4 mV',
            'Meter resolution, 1 mV: 1 mV',
            'Warm diode, 8 °C × 2 mV: 16 mV',
            'Fix the biggest first',
          ],
        },
      },
      {
        solve: {
          title: 'The warm diode',
          prompt: 'One diode reading was taken when the diode was 8 °C warmer than during the rest of the run. Voltage falls about 2 mV per °C. How many millivolts is that point off?',
          answer: 16,
          tolerance: 0.5,
          unit: 'mV',
          hints: [
            'The shift is the temperature difference times 2 mV per degree.',
            '8 × 2.',
          ],
          solution: '8 °C × 2 mV/°C = 16 mV. The point is 16 mV low, as big as the other errors put together.',
          after: 'Sixteen millivolts from one warm hand. Temperature wins again.',
        },
      },
      {
        check: {
          ask: 'Which of these errors should you fix first?',
          replies: [
            'The 5 % resistor tolerance, about 2 mV',
            'The meter loading, about 4 mV',
            'The temperature drift, about 16 mV',
            'The meter’s 1 mV resolution',
          ],
          right: 2,
          why: 'Fix the biggest error first: it shifts your answer most. Here temperature is four times the next one, so keep the parts at one temperature.',
        },
      },
      {
        lab: {
          title: 'Fit the line and find n',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has plotted the four example points on a semi-log chart and drawn a line through the first three.',
          steps: [
            {
              do: 'Look at the four points on the chart',
              see: 'The first three lie on a straight line. The fourth, at 8.3 mA, sits about 25 mV above where the line would put it.',
            },
            {
              do: 'Measure the slope between the first and third points',
              ask: '8.6 µA at 0.411 V and 0.84 mA at 0.612 V span two decades. What is the slope, in mV per decade?',
              replies: ['201 mV', '101 mV', '60 mV'],
              right: 1,
              why: 'The voltage changed 201 mV over 1.99 decades, which is 101 mV per decade. Dividing by the decades is the step to remember.',
            },
            {
              do: 'Convert the slope to n',
              ask: 'With 101 mV per decade and 59.6 mV for the ideal, what is n?',
              replies: ['0.6', '6.0', '1.7'],
              right: 2,
              why: 'n = 101 ÷ 59.6 = 1.7. Between 1 and 2, as expected for a small silicon diode.',
            },
            {
              do: 'Explain the fourth point',
              ask: 'Why does the 8.3 mA point sit above the line?',
              replies: [
                'The diode was cooled',
                'Internal series resistance adds I × R of voltage',
                'The battery was flat',
              ],
              right: 1,
              why: 'A few ohms inside the diode drop a few tens of millivolts at high current. That is a property of the part, not a mistake in your work.',
            },
          ],
          record: 'In your own words: what does the slope of your own plot tell you about your diode?',
          after: 'Slope gives n, and the bend gives you the series resistance. One chart, two facts.',
        },
      },
      { say: 'Now compare with something outside your table. A datasheet states a guaranteed forward voltage at a stated current. Yours should sit inside it.' },
      { say: 'A trick for any error budget: write the sizes side by side. The largest one is almost always a surprise, and it is where your effort pays.' },
      { say: 'Then pick one improvement and rerun. More points, a steadier temperature, or a second run. One change at a time, so you know what helped.' },
      {
        explain: {
          ask: 'In your own words: what does the slope of your plot tell you about your diode?',
          look: ['slope', 'decade', 'ideality', 'voltage', 'current'],
          model: 'The slope is how many millivolts the diode needs for each tenfold rise in current. Dividing by 59.6 mV gives n. A larger n means a less ideal diode, and a bend at the top means the diode’s own resistance is showing.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now check your own work. Last lesson of the class: finish it and show it to someone.' },
    ],
    recap: [
      'Plot I on a log axis against V. A straight line means exponential, and the slope in mV per decade is the result.',
      'Ideality factor n = (mV per decade) ÷ 59.6. A small silicon diode is often between 1 and 2.',
      'Convert every error to millivolts and fix the largest first. Temperature, at about 2 mV per °C, is often the biggest.',
      'A point that bends away from the line is information: at high current it shows the diode’s internal resistance.',
    ],
    words: [
      { term: 'semi-log plot', means: 'a chart with one axis linear and the other logarithmic' },
      { term: 'slope', means: 'how much one quantity changes per unit of the other' },
      { term: 'error budget', means: 'a list of error sources, each turned into the same units so they can be ranked' },
      { term: 'series resistance', means: 'the small resistance inside a diode that adds voltage at high current' },
      { term: 'fit', means: 'a line drawn through data to show its trend and slope' },
    ],
    homework: {
      deed: 'Plot your curve, fit it and find your n and your biggest error',
      how: '1) In a spreadsheet, make a scatter chart: Vd on the x axis, current on a log y axis. Do the silicon diode and each LED. 2) Pick two points on the straight part and compute mV per decade: ΔV ÷ log₁₀(I2 ÷ I1). 3) Compute n = (mV per decade) ÷ 59.6 for each device. (LEDs often come out above 2: that is normal for them, and worth a note.) 4) List four error sources in a table with their size in mV, and mark the largest. 5) Note any point that bends away from the line and your explanation. Save a picture of the chart and the table.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'semi201-16',
    title: 'Project Finish: Report, Résumé and What Next',
    minutes: 13,
    goals: [
      'Write a one-page report whose graph and claims can be trusted',
      'Describe the project on a résumé and in a 60-second interview story',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'Work is not finished until someone else can read it. Today you turn your measurements into something you can hand over, and put on a résumé.',
        board: {
          title: 'SEMI 201 · Lesson 16: Finish and show it',
          lines: [
            'A one-page report from question to conclusion',
            'A graph that can be read without you',
            'An honest résumé bullet and a 60-second story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A report follows the same order as your project. It fits on a page, and a stranger should know your question and answer after thirty seconds.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title and one-line question',
            'Method: circuit photo, parts, safety notes',
            'Results: the graph and the table, with units',
            'Analysis: slope, n, prediction and datasheet compared',
            'Conclusion, and the limits of what it shows',
          ],
        },
      },
      {
        say: 'The graph does most of the talking. Make it readable by someone who was not at your desk.',
        board: {
          title: 'A graph anyone can read',
          lines: [
            'Axis labels with units: V (volts), I (A, log scale)',
            'A title that says what it shows',
            'One marker style per device, with a legend',
            'The fit line drawn, its slope written beside it',
            'Date, your name, and the room temperature',
          ],
        },
      },
      { say: 'Be careful what you claim. Say what your data shows, for your diode, in your conditions. A few resistors and a multimeter cannot show more.' },
      {
        check: {
          ask: 'Which sentence is the most honest conclusion for your report?',
          replies: [
            'All silicon diodes have n = 1.7',
            'For my diode, two runs at room temperature gave n of 1.7 and 1.6',
            'My result proves the ideal diode equation is wrong',
          ],
          right: 1,
          why: 'It claims only what was measured, on one diode, and shows the repeat. The others claim far more than one small experiment can support.',
        },
      },
      {
        say: 'Now the résumé. A good bullet has a past-tense verb, what you did, the tools, a number and what you found. One or two lines, no jargon.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Start with a verb: Measured, Built, Plotted',
            'Say what you did and with which tools',
            'Include a number: decades, parts, n, errors',
            'End with what you found or decided',
            'Avoid “responsible for” and “worked on”',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet (one or two sentences) for your diode project. Start with a past-tense verb, name the diode or LED, include a number and say what you found.',
          starter: 'Responsible for working on a diode project.',
          tests: [
            { name: 'Between 18 and 45 words', words: [18, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with a past-tense verb ending in -ed', uses: '^\\s*[A-Z][a-z]+ed\\b' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names the diode or LED', uses: '\\b(diodes?|LEDs?)\\b', flags: 'i' },
            { name: 'Avoids weak openers', lacks: 'responsible for|worked on|helped with', flags: 'i' },
          ],
          hints: [
            'Open with a verb like “Measured” or “Plotted”, never “Responsible for”.',
            'Add a number: how many decades of current, how many devices, or your n.',
            'Finish with what you found, for example what caused the scatter.',
          ],
          solution: 'Measured the I-V curves of a silicon diode and two LEDs over three decades of current using a multimeter and resistors, then found an ideality factor of 1.7 and traced the scatter to temperature.',
          review: 'A good bullet opens with a past-tense verb, says what was done with which tools, gives a real number, and ends with a finding. It must be true of the student’s own project.',
          after: 'Now every word of that line is something you can defend in an interview.',
        },
      },
      { say: 'Name the files so a stranger can tell what they are: diode-iv-report.pdf, not final2. Small habits like that show up in how people judge your work.' },
      {
        say: 'Share it carefully. A PDF with the report, the graph and a photo of your setup is a portfolio piece. Leave out your address and phone number.',
      },
      {
        say: 'In an interview, tell it as a short story: situation, task, action and result. Sixty seconds. And be honest about its scale.',
        board: {
          title: 'The 60-second story',
          lines: [
            'Situation: I wanted to see how a diode really behaves',
            'Task: measure its curve over three decades of current',
            'Action: a resistor ladder, a spreadsheet, a semi-log fit',
            'Result: n of about 1.7; temperature was my biggest error',
            'Say it is a home project with a multimeter',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks how accurate your result is. What is the best answer?',
          replies: [
            'Perfectly accurate: I used a digital meter',
            'I would not be able to say',
            'About 0.1 in n between two runs. Temperature was my largest error',
          ],
          right: 2,
          why: 'It gives a number from your own repeat, and names your biggest error. That shows you understand the limits of your own work.',
        },
      },
      { say: 'Practice the story out loud once. A line that reads well on paper can still stumble when spoken, and the stumble is where you learn what to cut.' },
      { say: 'Now, what next. This class gave you the physics. The two that follow in this room show how the junction is built and how it becomes a transistor.' },
      {
        say: 'Read the board. The two books are standard university texts you can find in a library, and nanoHUB offers free simulators for p-n junctions.',
        board: {
          title: 'What to learn next',
          lines: [
            'SEMI 202: how these doped layers are made',
            'SEMI 301: the transistor, built from junctions',
            'Neamen, Semiconductor Physics and Devices',
            'Pierret, Semiconductor Device Fundamentals',
            'nanoHUB: free semiconductor tools and lectures',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: what did your project show about how a real diode behaves, and how sure are you?',
          look: ['slope', 'n', 'temperature', 'error', 'decade'],
          model: 'My diode needed about 100 mV more for each tenfold rise in current, which gives n of about 1.7, steeper than ideal. At high current its internal resistance showed. I am fairly sure, with two runs agreeing within about 0.1, and temperature was my biggest error.',
        },
      },
      { pause: PAUSE },
      { say: 'You started this class with a gap in a crystal. You end it with a measurement of your own. Take the final test when you are ready.' },
    ],
    recap: [
      'A one-page report runs question, method, results, analysis, conclusion, with a graph labeled in units.',
      'Claim only what your data shows: for your diode, in your conditions, with the repeat runs behind it.',
      'A résumé bullet is a past-tense verb, what and with which tools, a number and a finding. Tell the story in 60 seconds.',
      'Next: SEMI 202 and 301, a standard device textbook such as Neamen or Pierret, and nanoHUB’s free tools.',
    ],
    words: [
      { term: 'conclusion', means: 'what your data shows, stated with its limits' },
      { term: 'portfolio', means: 'a set of your work that you show to employers or schools' },
      { term: 'résumé bullet', means: 'one or two lines on a résumé that describe something you did and its result' },
      { term: 'repeatability', means: 'whether repeating a measurement gives the same result' },
    ],
    homework: {
      deed: 'Finish your one-page report and your résumé bullet',
      how: '1) Write the one-page report: title and question, method with a photo of your setup, the graph and table with units, the analysis (slope, n, prediction, error budget), and a conclusion that states its limits. 2) Write your résumé bullet and a 60-second interview story (situation, task, action, result). 3) Export the report as a PDF and keep it in a folder named for the project; leave your address and phone number off it. 4) Show it to one real person, a friend, teacher or relative, and note one thing they asked. 5) Write down which class you will take next.',
      link: 'https://nanohub.org/',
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
  {
    ask: 'Silicon is doped with 6 × 10¹⁶ phosphorus and 2 × 10¹⁶ boron atoms per cm³. At room temperature (ni = 10¹⁰ cm⁻³), about how many holes per cm³ does it have?',
    replies: ['4 × 10¹⁶', '6 × 10¹⁶', '2.5 × 10³', '1.7 × 10³'],
    right: 2,
    why: 'The dopants cancel: n ≈ 6 × 10¹⁶ − 2 × 10¹⁶ = 4 × 10¹⁶. Then p = ni² ÷ n = 10²⁰ ÷ (4 × 10¹⁶) = 2.5 × 10³. Forgetting the boron gives 1.7 × 10³.',
  },
  {
    ask: 'A fiber detector must respond to light out to 1,310 nm. What is the largest band gap its material may have?',
    replies: ['0.95 eV', '1.31 eV', '1.12 eV', '1.9 eV'],
    right: 0,
    why: 'The limit is the photon energy at that wavelength: 1,240 ÷ 1,310 = 0.95 eV. A larger gap, such as silicon’s 1.12 eV, would not absorb 1,310 nm light.',
  },
  {
    ask: 'A datasheet lists a diode’s forward voltage as 0.9 V typical and 1.1 V maximum at 500 mA. For worst-case heat at 500 mA, which VF do you use, and what power results?',
    replies: ['0.9 V, giving 0.45 W', '1.1 V, giving 0.45 W', '0.9 V, giving 0.55 W', '1.1 V, giving 0.55 W'],
    right: 3,
    why: 'Design on the guaranteed worst case, 1.1 V. P = V × I = 1.1 × 0.5 = 0.55 W. The typical value would understate the heat on an unlucky part.',
  },
  {
    ask: 'A 5 V supply drives an LED that drops 2.0 V at 10 mA. You have 270, 330 and 470 ohm resistors. Which keeps the current nearest 10 mA without going over it?',
    replies: ['270 Ω', '330 Ω', '470 Ω', '300 Ω'],
    right: 1,
    why: 'Exact R is 3.0 V ÷ 0.010 A = 300 Ω, which is not a standard value. 270 Ω gives 11 mA, over the target. 330 Ω gives 9.1 mA, just under.',
  },
  {
    ask: 'A 300 W panel sits where there are 5 peak sun hours a day, with a system efficiency of 0.8. About how many watt-hours a day does it deliver?',
    replies: ['1,500 Wh', '1,875 Wh', '1,200 Wh', '2,400 Wh'],
    right: 2,
    why: 'Energy = 300 W × 5 h × 0.8 = 1,200 Wh. Leaving out the 0.8 gives 1,500 Wh, which ignores losses in the wiring, controller and battery.',
  },
  {
    ask: 'A four-point probe forces 1.000 mA and reads 20.0 mV on a thin doped layer. What is its sheet resistance? Use Rs = 4.532 × V ÷ I.',
    replies: ['90.6 Ω/sq', '20.0 Ω/sq', '4.4 Ω/sq', '453 Ω/sq'],
    right: 0,
    why: 'V ÷ I = 0.020 ÷ 0.001 = 20.0 Ω. Times the geometry factor 4.532 gives 90.6 Ω/sq. Forgetting the factor gives 20.',
  },
  {
    ask: 'A 5 V supply, a 470 Ω resistor and a silicon diode are in series. Taking the diode’s drop as 0.65 V, about what current flows?',
    replies: ['10.6 mA', '4.4 mA', '0.93 mA', '9.3 mA'],
    right: 3,
    why: 'The resistor drops 5 − 0.65 = 4.35 V. I = 4.35 ÷ 470 = 9.3 mA. Ignoring the diode’s drop gives 10.6 mA.',
  },
  {
    ask: 'In the diode project you measure Vs and Vd and compute I = (Vs − Vd) ÷ R, instead of putting the meter across a 1 MΩ resistor. Why?',
    replies: [
      'The resistor would overheat',
      'A meter across a large resistor shares its current and skews the result',
      'Voltage across a resistor cannot be read',
      'The meter would reverse the diode’s polarity',
    ],
    right: 1,
    why: 'A meter’s input resistance, about 10 MΩ, is in parallel with 1 MΩ and takes roughly a tenth of the current. Measuring Vs and Vd leaves the circuit untouched.',
  },
  {
    ask: 'On your semi-log plot a diode shows 120 mV per decade of current. About what is its ideality factor n? (The ideal is 59.6 mV per decade.)',
    replies: ['0.5', '1.0', '2.0', '7.2'],
    right: 2,
    why: 'n = 120 ÷ 59.6 = 2.0. A value from 1 to 2 is typical, and this one is at the top of that range, twice as steep as ideal.',
  },
  {
    ask: 'You warm a diode with your fingers by about 10 °C while it carries a fixed current. Its forward voltage falls about 2 mV per °C. How does its reading change?',
    replies: ['It falls about 20 mV', 'It rises about 20 mV', 'It falls about 2 mV', 'It does not change'],
    right: 0,
    why: 'A warmer diode needs less voltage for the same current: 10 °C × 2 mV/°C = 20 mV lower. That is why parts are kept at a steady temperature during a measurement.',
  },
];
