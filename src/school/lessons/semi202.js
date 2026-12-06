// SEMI 202 — Chip Fabrication. Professor Maarten Verhoeven, the Clean Room (the
// Foundry). The clean room, wafers and gowning; photolithography; etching,
// deposition and doping; the process flow of one transistor. Stations: 0 the
// demonstration table (the particle counter; the cutaway transistor), 1 the
// lithography bay (Mireille: spin, expose, develop), 2 the probe station (Jun-ho:
// four-point probe, sheet resistance). Builds on SEMI 201 (doping, the p-n
// junction). Device physics is SEMI 301's, packaging and die yield SEMI 303's.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'semi202-1',
    title: 'The Clean Room: Wafers, Gowning and Contamination',
    minutes: 14,
    goals: [
      'Describe a wafer and say why contamination ruins chips',
      'Explain how clean-room air, suits and habits keep wafers clean',
      'Read a clean-room class and convert it to particles per cubic meter',
    ],
    steps: [
      {
        say: 'Welcome to the Clean Room, the cleanest place most people will ever stand. Far cleaner than a hospital operating room.',
        board: {
          title: 'SEMI 202 · Lesson 1: The clean room',
          lines: [
            'Wafers: what we build on',
            'Contamination: why one speck can ruin a chip',
            'Clean air, clean suits, clean habits',
            'Today: gowning, and how clean is clean',
          ],
        },
      },
      { say: 'Start with the wafer. It is a thin round slice of single-crystal silicon, like the ingot beside us. The big fabs use wafers twelve inches across.' },
      {
        say: 'Those twelve inches are 300 millimeters. Older plants and special chips use 200 millimeter wafers. All of them start as a slice of ingot.',
        board: {
          title: 'Wafers',
          lines: [
            '300 mm (12 in): 775 µm thick, in leading fabs',
            '200 mm (8 in): 725 µm thick, older and specialty chips',
            'Czochralski method: a seed crystal pulled from the melt',
            'A notch on the edge marks the crystal direction',
            'Area of a 300 mm wafer: π × 15² = 707 cm²',
          ],
        },
      },
      { say: 'One wafer carries hundreds of chips at once. They are cut apart at the very end. Making them all together is what makes each chip cheap.' },
      { say: 'Now the enemy. A speck of dust, a flake of skin, a drop of spit. A chip’s wires are tens of nanometers wide. A half-micron speck is a boulder.' },
      {
        say: 'Contaminants come in four families. Each one ruins chips in its own way, and each has its own cure.',
        board: {
          title: 'What goes wrong',
          lines: [
            'Particles: dust, skin, fibers. Cause shorts and open wires',
            'Metal ions: Na, Fe, Cu. Leak current and shift transistors',
            'Organics: oils and resist residue. Block later steps',
            'Native oxide: silicon “rusts” within minutes in air',
            'Every family has its own cleaning step',
          ],
        },
      },
      { say: 'People are the biggest source. We shed skin constantly, and a person walking in ordinary clothes can put out millions of particles a minute.' },
      { say: 'So the air is filtered and kept moving. Filters in the ceiling push air straight down in a steady curtain, and it leaves through the perforated floor.' },
      {
        say: 'Cleanliness is a number. The old U.S. class counts particles of half a micron or larger in one cubic foot of air.',
        board: {
          title: 'How clean is clean',
          lines: [
            'HEPA filter: removes 99.97 % of particles at 0.3 µm',
            'Laminar flow: air moves straight down, carrying dust away',
            'Slightly higher pressure inside: leaks go out, not in',
            'Class 100 (ISO 5): at most 100 particles ≥ 0.5 µm per ft³',
            'Ordinary room air: about a million per ft³',
          ],
        },
      },
      { say: 'ISO 5 is the international name for about the same air as Class 100. Chip making happens at ISO 5 or cleaner, right where the wafer is.' },
      { say: 'Gowning is the next defense. The suit isn’t there to protect you from the fab. It protects the fab from you. Mireille will tell you the same.' },
      {
        say: 'The order varies by plant, but the logic is the same: cover what sheds the most first, and put on the cleanest thing, the gloves, last.',
        board: {
          title: 'Gowning',
          lines: [
            'Typical order: hood, mask, coverall, boots, goggles, gloves',
            'Gloves last: they are the part that touches wafers',
            'Never touch skin, then a suit or a wafer',
            'Walk slowly: fast movement stirs up particles',
            'Wafers ride in sealed pods (FOUPs), not in your hands',
          ],
        },
      },
      {
        check: {
          ask: 'Why do you put your gloves on last?',
          replies: [
            'They are the hardest part to put on over a suit',
            'So the cleanest layer is not touched by anything dirtier afterward',
            'So the supervisor can see them first',
          ],
          right: 1,
          why: 'Gloves are the part that handle wafers. Putting them on last means nothing you do afterward, such as pulling up a hood, touches them.',
        },
      },
      {
        lab: {
          title: 'Counting particles in the air',
          at: 0,
          intro: 'Come over to the demonstration table. A laser particle counter sits next to the dust chart. We are going to count what is in the air.',
          steps: [
            {
              do: 'Sample the air in the hallway',
              see: 'The counter ticks up fast. In ordinary indoor air it finds on the order of a million particles of half a micron or larger per cubic foot.',
            },
            {
              do: 'Sample the clean-room air, no one moving',
              ask: 'Class 100 allows at most 100 per cubic foot. About how much cleaner than the hallway air is that?',
              replies: ['About 10,000 times cleaner', 'About 100 times cleaner', 'About 10 times cleaner'],
              right: 0,
              why: 'One million divided by 100 is 10,000. Clean-room air is four orders of magnitude cleaner than ordinary room air.',
            },
            {
              do: 'Have Mireille walk past the counter',
              see: 'The count rises for a few moments. Even in a suit, movement stirs up particles, and the downward airflow needs time to sweep them away.',
            },
            {
              do: 'Look at a sealed wafer pod',
              ask: 'Why do operators carry wafers between tools in sealed pods?',
              replies: [
                'To keep wafers cool between tools',
                'The pod is a small clean environment that travels with the wafers',
                'To stop the wafers from being scratched by gloves',
              ],
              right: 1,
              why: 'The pod keeps the wafers in clean air, whatever the room around it does. It lets a whole lot move without anyone touching a wafer.',
            },
          ],
          record: 'In your own words: why is a person the dirtiest thing in a clean room?',
          after: 'A fab keeps its air this clean for one reason: every speck that lands on a wafer can kill a chip.',
        },
      },
      {
        say: 'Wafers also get chemical cleaning before most hot steps. The standard sequence is the RCA clean, from 1965: two baths, a rinse and a dry.',
        board: {
          title: 'The RCA clean',
          lines: [
            'SC-1: ammonia + peroxide + water. Lifts particles, organics',
            'SC-2: hydrochloric acid + peroxide + water. Removes metals',
            'Rinse in ultrapure water, then dry with no streaks',
            'A quick dilute HF dip strips the native oxide',
            'The wafer goes straight on to its next step',
          ],
        },
      },
      {
        solve: {
          title: 'Class 100 in a cubic meter',
          prompt: 'Class 100 allows at most 100 particles (0.5 µm or larger) per cubic foot. One cubic meter is 35.3 cubic feet. At most how many such particles are in a cubic meter of Class 100 air?',
          answer: 3530,
          tolerance: 40,
          unit: 'particles per m³',
          accept: ['3,530', '3531'],
          hints: [
            'Class 100 is a limit per cubic foot. A cubic meter holds 35.3 of them.',
            'Multiply the limit by the number of cubic feet: 100 × 35.3.',
          ],
          solution: 'Limit per cubic foot = 100. A cubic meter = 35.3 cubic feet, so the limit is 100 × 35.3 = 3,530 particles per cubic meter. ISO calls this class ISO 5.',
          after: 'ISO names it by the metric figure, about 3,520 per cubic meter. Same air.',
        },
      },
      { say: 'One more thing, and it is serious. Fabs use hydrofluoric acid, toxic gases like arsine and flammable silane. You follow your training and the alarms.' },
      {
        check: {
          ask: 'An alarm sounds for a gas leak while you are in the middle of a step. What do you do?',
          replies: [
            'Finish the step, then leave',
            'Leave by the marked route now: the wafer is not worth a life',
            'Check on the wafer first, then go',
          ],
          right: 1,
          why: 'Gas alarms mean get out immediately by the posted route. Wafers are replaceable and people are not. Fab safety training is built around this.',
        },
      },
      {
        note: {
          prompt: 'List three ways a person could contaminate a wafer, and how a clean room stops each one.',
          example: 'Skin flakes: stopped by the coverall and hood. Breath: stopped by the mask. Dirty hands: stopped by gloves put on last.',
        },
      },
      { pause: PAUSE },
      { say: 'So before a single transistor exists, most of the work is keeping the world off the wafer. Next, the first way we print on it: light.' },
    ],
    recap: [
      'A 300 mm wafer is 775 µm thick and carries hundreds of chips, which are cut apart at the end.',
      'Particles, metals, organics and native oxide each ruin chips differently. A single speck is huge next to a nanometer-scale wire.',
      'Ceiling filters, downward airflow, gowning with gloves last, sealed pods and the RCA clean keep wafers clean.',
      'Class 100 (ISO 5) means at most 100 particles of 0.5 µm or more per cubic foot, about 10,000 times cleaner than a room.',
    ],
    words: [
      { term: 'wafer', means: 'a thin round slice of single-crystal silicon that chips are built on' },
      { term: 'contamination', means: 'anything unwanted on a wafer: particles, metals, organics or oxide' },
      { term: 'HEPA filter', means: 'a filter that removes 99.97 % of particles of 0.3 µm' },
      { term: 'laminar flow', means: 'smooth, straight airflow that carries particles away from the wafers' },
      { term: 'Class 100 / ISO 5', means: 'air with at most 100 particles of 0.5 µm or larger per cubic foot' },
      { term: 'FOUP', means: 'the sealed pod that carries 300 mm wafers between tools' },
      { term: 'RCA clean', means: 'the standard two-bath chemical cleaning of a wafer, SC-1 and SC-2' },
    ],
    homework: {
      deed: 'Watch a fab tour video and list five clean-room rules you see',
      how: 'Search for a semiconductor fab tour or “inside a chip factory” video from a chipmaker (twelve to twenty minutes is plenty). While you watch, write down five rules or habits you can see that keep the wafers clean, such as gowning, pods, air flow or the amber lighting. Next to each, write which kind of contamination it stops.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'semi202-2',
    title: 'Photolithography: Printing with Light',
    minutes: 14,
    goals: [
      'Put the steps of photolithography in order',
      'Say what positive and negative resist do, and what a mask is for',
      'Use the Rayleigh formula to estimate the smallest line a scanner prints',
    ],
    steps: [
      {
        say: 'Now we draw. Chips are not carved with a tool. They are printed with light, one layer at a time. That is photolithography.',
        board: {
          title: 'SEMI 202 · Lesson 2: Photolithography',
          lines: [
            'The sequence: coat, bake, expose, develop',
            'Masks and reticles carry the pattern',
            'Positive and negative photoresist',
            'How small can light print? The Rayleigh rule',
          ],
        },
      },
      { say: 'It is a stencil and a photograph together. Coat the wafer with light-sensitive plastic, shine light through a pattern, and wash some of it away.' },
      {
        say: 'Here is the sequence. Every layer of every chip goes through these same steps, dozens of times.',
        board: {
          title: 'The litho sequence',
          lines: [
            '1 Prime the wafer (HMDS vapor helps resist stick)',
            '2 Spin-coat the resist, then soft bake',
            '3 Align and expose through the mask',
            '4 Post-exposure bake, then develop (TMAH)',
            '5 Inspect, hard bake: the pattern is now in resist',
          ],
        },
      },
      { say: 'Photoresist is the light-sensitive coating. Positive resist turns soluble where light hits it. Negative resist hardens where light hits it.' },
      {
        say: 'Either way, the resist ends up as a stencil. The next step, an etch or an implant, only touches silicon where the resist has gone.',
        board: {
          title: 'Resist',
          lines: [
            'Positive: exposed resist dissolves in the developer',
            'Negative: exposed resist hardens and stays',
            'Developer for positive resist: TMAH, a water-based base',
            'A thin film: from tens of nm to a few µm',
            'After the next step the resist is stripped off',
          ],
        },
      },
      { say: 'The mask is a quartz plate with a chrome pattern. In a stepper it is called a reticle, and the lens shrinks its image four times.' },
      { say: 'A stepper exposes one small field, hops to the next and repeats. A scanner does the same, but sweeps reticle and wafer together past a slit.' },
      { say: 'And every layer must land on the one before it, within a few nanometers on a modern chip. Otherwise a contact misses its wire. That is called overlay.' },
      {
        lab: {
          title: 'Spin, expose, develop',
          at: 1,
          intro: 'Come to the lithography bay, under the amber lamps. Mireille has a clean wafer, a spin coater and a mask with fine lines.',
          steps: [
            {
              do: 'Spin the resist at 3,000 rpm',
              see: 'A puddle of resist in the middle spreads to the edge in seconds and leaves a mirror-smooth film about a micron thick.',
            },
            {
              do: 'Spin the next wafer at 5,000 rpm',
              ask: 'The next wafer spins faster, at 5,000 rpm. How does the resist film change?',
              replies: ['It comes out thinner', 'It comes out thicker', 'It stays the same'],
              right: 0,
              why: 'Faster spinning throws off more resist, so the film is thinner. Film thickness goes roughly as one over the square root of the spin speed.',
            },
            {
              do: 'Expose through the mask',
              see: 'Nothing visible happens. The resist now holds a latent image: invisible, but chemically different where light fell. The amber light keeps it from fogging.',
            },
            {
              do: 'Develop the wafer',
              ask: 'The mask has opaque chrome lines on clear glass, and the resist is positive. After developing, where is resist left?',
              replies: [
                'Everywhere except under the lines',
                'Under the lines, where no light fell',
                'Nowhere: all of it dissolves',
              ],
              right: 1,
              why: 'Positive resist dissolves where light hit it. Chrome blocked the light under the lines, so the resist there is unchanged and stays.',
            },
            {
              do: 'Inspect it under the microscope',
              see: 'Clean parallel ridges of resist stand on the wafer with sharp edges, an exact copy of the mask’s pattern.',
            },
          ],
          record: 'In your own words: what is a latent image, and why is the bay lit amber?',
          after: 'Coat, expose, develop. That loop prints every layer of every chip.',
        },
      },
      { say: 'Now the big question: how small a line can you print? Light spreads as it squeezes through small openings. That is diffraction, and it sets the limit.' },
      {
        say: 'Lord Rayleigh’s rule gives the smallest feature a lens can print. Shorter light and a bigger lens print finer lines.',
        board: {
          title: 'The Rayleigh rule',
          lines: [
            'Smallest line: CD = k₁ × λ / NA',
            'λ: wavelength. Shorter prints finer',
            'NA: numerical aperture of the lens. Larger prints finer',
            'k₁: process factor, about 0.25 at the physical limit',
            'Depth of focus shrinks as NA grows',
          ],
        },
      },
      {
        say: 'Over forty years, fabs marched down the wavelengths. Each step needed new light, new resists and new lenses.',
        board: {
          title: 'Light sources',
          lines: [
            'i-line, mercury lamp: 365 nm',
            'KrF laser: 248 nm · ArF laser: 193 nm',
            'ArF immersion: water over the wafer, NA up to 1.35',
            'EUV: 13.5 nm, mirrors in a vacuum, NA 0.33',
            '“3 nm” chip names are labels, not measured lengths',
          ],
        },
      },
      {
        solve: {
          title: 'Immersion ArF resolution',
          prompt: 'An immersion scanner uses ArF light (λ = 193 nm) with NA = 1.35. The process factor is k₁ = 0.30. What smallest line CD does the Rayleigh rule give, in nm?',
          answer: 42.9,
          tolerance: 0.5,
          unit: 'nm',
          hints: [
            'CD = k₁ × λ ÷ NA. Put in k₁ = 0.30, λ = 193 and NA = 1.35.',
            'Multiply 0.30 × 193 = 57.9 first, then divide by 1.35.',
          ],
          solution: 'CD = k₁ λ / NA = 0.30 × 193 ÷ 1.35 = 57.9 ÷ 1.35 = 42.9 nm.',
          after: 'About 43 nanometers from a 193-nanometer beam, thanks to water and a clever process.',
        },
      },
      { say: 'Notice what water did. Its refractive index is about 1.44 at 193 nm, which pushed the NA past 1 and bought a generation without a new light.' },
      { say: 'Below about that size, one exposure runs out of room. Fabs then print a layer in two or more passes, called multiple patterning, or switch to EUV.' },
      {
        check: {
          ask: 'A fab wants finer lines with the same laser and the same k₁. What can it change?',
          replies: [
            'Use a longer wavelength',
            'Raise the numerical aperture of the lens',
            'Make the chrome on the mask thicker',
          ],
          right: 1,
          why: 'Smaller CD comes from a smaller wavelength or a larger NA. With the laser fixed, a larger NA, for example by immersion, is the lever left.',
        },
      },
      {
        check: {
          ask: 'A fab moves from 193 nm light to 13.5 nm light, with the same NA and k₁. The smallest line becomes about...',
          replies: ['The same', '14 times larger', '14 times smaller'],
          right: 2,
          why: 'CD is proportional to λ. 193 ÷ 13.5 ≈ 14, so the smallest line shrinks about 14 times. Real EUV tools have a lower NA, so the gain is smaller.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does a positive resist turn a mask’s pattern into a stencil on the wafer?',
          look: ['light', 'dissolves', 'developer', 'mask', 'stencil'],
          model: 'Light passes through the clear parts of the mask and hits the resist. Where it hits, positive resist turns soluble, and the developer washes it away. Where the mask’s chrome blocked the light, the resist stays. What is left is a stencil copy of the pattern.',
        },
      },
      { pause: PAUSE },
      { say: 'Printing is only half the job. The resist is a stencil, and next time we use it to take material away, put it down, and change the silicon itself.' },
    ],
    recap: [
      'Litho steps: prime, spin-coat, soft bake, align and expose, post-exposure bake, develop, inspect.',
      'Positive resist dissolves where light hit it, and negative hardens. Either way it becomes a stencil.',
      'Smallest line CD = k₁ λ / NA: use shorter light and a bigger lens.',
      'Wavelengths marched from 365 nm to 193 nm (and immersion) to EUV at 13.5 nm.',
    ],
    words: [
      { term: 'photoresist', means: 'a light-sensitive coating that becomes a stencil when exposed and developed' },
      { term: 'reticle', means: 'the plate that carries the chip’s pattern; the lens shrinks its image' },
      { term: 'latent image', means: 'the invisible chemical pattern left in resist after exposure' },
      { term: 'numerical aperture', means: 'NA: how wide a cone of light the lens gathers; a larger NA prints finer lines' },
      { term: 'critical dimension', means: 'CD: the smallest line a step must print' },
      { term: 'overlay', means: 'how accurately one layer’s pattern lands on the previous layer’s' },
      { term: 'EUV', means: 'extreme ultraviolet light at 13.5 nm, focused by mirrors in a vacuum' },
    ],
    homework: {
      deed: 'Compute the smallest printable line for four scanners',
      how: 'Use CD = k₁ × λ / NA with k₁ = 0.35 for each: i-line (365 nm, NA 0.60), KrF (248 nm, NA 0.93), ArF immersion (193 nm, NA 1.35) and EUV (13.5 nm, NA 0.33). You should get about 213, 93, 50 and 14 nm. Then write two sentences on which lever, wavelength or NA, did more of the work between the first scanner and the last.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'semi202-3',
    title: 'Etching, Deposition and Doping',
    minutes: 14,
    goals: [
      'Choose between wet and plasma etching and explain isotropic and anisotropic',
      'Name the main ways to grow or deposit a film, and what each is for',
      'Describe ion implantation and the anneal after it, and size a dose',
    ],
    steps: [
      {
        say: 'The resist is only a stencil. Today: what we do through its openings. Take material away, put material down, and change what the silicon is.',
        board: {
          title: 'SEMI 202 · Lesson 3: Etch, deposit, dope',
          lines: [
            'Etching: wet and plasma',
            'Deposition: oxide, polysilicon, metal',
            'Ion implantation: placing dopants',
            'Anneal: repairing the crystal',
          ],
        },
      },
      { say: 'Three verbs run a fab: subtract, add and change. Etching subtracts. Oxidation and deposition add. Doping changes.' },
      {
        say: 'Start with subtracting. There are two families of etch, and the choice between them is the most common call a process engineer makes.',
        board: {
          title: 'Etching',
          lines: [
            'Wet etch: liquid chemistry. HF dissolves SiO₂ but not Si',
            'Dry etch: a plasma of reactive gas, ions and radicals',
            'Isotropic: etches sideways as fast as down',
            'Anisotropic: etches straight down',
            'Selectivity: etch rate of target ÷ rate of what to keep',
          ],
        },
      },
      { say: 'Wet etching is cheap and very selective. But it eats sideways under the resist, an undercut as big as the depth. That ruins small features.' },
      { say: 'Plasma etching accelerates ions with an electric field so they hit the wafer straight down. The walls come out vertical and the line stays as drawn.' },
      { say: 'The gas is picked for the film. Fluorocarbons such as CHF₃ or C₄F₈ etch oxide. SF₆, or chlorine and HBr, etch silicon.' },
      {
        check: {
          ask: 'A 0.5 µm film is wet-etched isotropically through a 2.0 µm resist opening, just to clear it. About how wide is the opening in the film at the top?',
          replies: ['2.0 µm', '3.0 µm', '2.5 µm'],
          right: 1,
          why: 'An isotropic etch undercuts by about the depth on each side: 0.5 µm per side. The opening is 2.0 + 0.5 + 0.5 = 3.0 µm.',
        },
      },
      {
        say: 'Now adding. The cleanest film is grown from the wafer itself. Others are laid down on top by gases or by metal vapor.',
        board: {
          title: 'Growing and depositing',
          lines: [
            'Thermal oxide: silicon in O₂ or steam at 900–1100 °C',
            'It grows into the wafer: 44 % of its thickness is old silicon',
            'CVD: gases react on the wafer: oxide, nitride, polysilicon',
            'ALD: one atomic layer per cycle, for ultrathin films',
            'Metals: sputtered, or copper electroplated',
          ],
        },
      },
      { say: 'Dry oxygen grows a slow, dense oxide, right for a thin gate. Steam grows thick oxide fast, which suits thick insulating layers.' },
      { say: 'Copper is hard to etch. So fabs build it backward: etch trenches in the insulator, fill them with copper, polish the excess away. That is damascene.' },
      { say: 'CMP, chemical-mechanical polishing, uses a slurry and a spinning pad to make the surface flat. Flat matters, because the next layer must focus.' },
      { say: 'Now changing. A furnace used to soak dopants in. Today almost all go in by ion implantation: an accelerator fires dopant ions into the wafer.' },
      {
        say: 'Ions are sorted by mass, accelerated by an electric field and aimed at the wafer. Energy sets the depth, and dose sets how many.',
        board: {
          title: 'Ion implantation',
          lines: [
            'Dopant ions (B, P, As), accelerated from 1 keV to 1 MeV',
            'Energy sets the depth. Dose sets the number per cm²',
            'Doses range from 10¹¹ to 10¹⁶ ions/cm²',
            'Resist, oxide or nitride block the ions elsewhere',
            'Dose = I × t / (q × A) for singly charged ions',
          ],
        },
      },
      { say: 'Implanting wrecks the crystal, because atoms are knocked out of place. So the wafer is annealed: heated to about 1,000 degrees, often for seconds.' },
      {
        solve: {
          title: 'An implant dose',
          prompt: 'An implanter delivers a 1.0 mA beam of singly charged ions to a wafer of area 700 cm² for 11.2 s. Use q = 1.602 × 10⁻¹⁹ C. What is the dose, in units of 10¹² ions/cm²?',
          answer: 99.9,
          tolerance: 1,
          unit: '× 10¹² ions/cm²',
          accept: ['9.99e13', '1e14'],
          hints: [
            'Charge delivered = I × t = 0.0010 A × 11.2 s. Ions = charge ÷ q.',
            'Charge = 0.0112 C, so ions = 6.99 × 10¹⁶. Divide by the 700 cm² area, then express in units of 10¹².',
          ],
          solution: 'Charge = 0.0010 × 11.2 = 0.0112 C. Ions = 0.0112 ÷ (1.602 × 10⁻¹⁹) = 6.99 × 10¹⁶. Dose = 6.99 × 10¹⁶ ÷ 700 = 9.99 × 10¹³ = 99.9 × 10¹² ions/cm².',
          after: 'About 10¹⁴ ions per square centimeter, typical for a light implant. Heavy source and drain implants run near 10¹⁵.',
        },
      },
      {
        lab: {
          title: 'Sheet resistance of an implant',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has implanted wafers and a four-point probe. We are going to see what the anneal does.',
          steps: [
            {
              do: 'Probe the as-implanted wafer',
              see: 'Phosphorus was implanted into p-type silicon but not annealed. The reading is very high: the crystal is damaged and few dopants are electrically active.',
            },
            {
              do: 'Anneal the wafer and probe again',
              see: 'After a rapid anneal near 1,000 °C the reading falls by orders of magnitude. The crystal healed and the phosphorus sits in the lattice, ready to donate electrons.',
            },
            {
              do: 'Work out the sheet resistance',
              ask: 'The probe forces 1.00 mA and reads 22.1 mV. Sheet resistance is 4.532 × V ÷ I. About what is it?',
              replies: ['100 ohms per square', '22 ohms per square', '4.5 ohms per square'],
              right: 0,
              why: 'V ÷ I = 22.1 mV ÷ 1.00 mA = 22.1 ohms. Times 4.532 gives 100 ohms per square.',
            },
            {
              do: 'Compare with a wafer given twice the dose',
              ask: 'Another wafer got twice the dose and the same anneal. Its sheet resistance will be about...',
              replies: ['Double', 'Half', 'The same'],
              right: 1,
              why: 'Twice the dose gives about twice the carriers in the layer, so conduction doubles and sheet resistance halves. Mobility changes a little, but not enough to alter this.',
            },
          ],
          record: 'In your own words: why does an implanted wafer need an anneal before it conducts well?',
          after: 'Implant to place the dopants, anneal to wake them up. Fabs measure sheet resistance on every lot.',
        },
      },
      {
        check: {
          ask: 'Right after an implant, a wafer is annealed. Why?',
          replies: [
            'To harden the resist',
            'To cool the wafer back down',
            'To repair crystal damage so dopants take lattice sites',
          ],
          right: 2,
          why: 'The beam knocks atoms out of place and leaves most dopants out of position. The heat lets the lattice heal and the dopants settle where they donate carriers.',
        },
      },
      {
        solve: {
          title: 'The resist’s budget',
          prompt: 'A plasma etches oxide at 300 nm/min and photoresist at 60 nm/min. To clear 1.0 µm of oxide plus a 20 % overetch, how much resist, in nm, is used up?',
          answer: 240,
          unit: 'nm',
          hints: [
            'With overetch the oxide etch is 1,000 nm × 1.2 = 1,200 nm. How long does that take at 300 nm/min?',
            'Time = 1,200 ÷ 300 = 4 minutes. Resist is consumed at 60 nm/min over that time.',
          ],
          solution: 'Etch 1,000 × 1.2 = 1,200 nm of oxide. Time = 1,200 ÷ 300 = 4.0 min. Resist used = 60 × 4.0 = 240 nm. The resist must start thicker than that.',
          after: 'A selectivity of 5 to 1 here. A thicker resist or a better selectivity buys more margin.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do fabs prefer plasma etching for the smallest features, even though wet etching is cheaper?',
          look: ['isotropic', 'undercut', 'vertical', 'anisotropic', 'plasma'],
          model: 'A wet etch is isotropic and cuts sideways under the resist as fast as it cuts down, so small lines would be eaten away. A plasma etch pulls ions straight down, giving vertical walls and keeping each line the width the resist defined.',
        },
      },
      { pause: PAUSE },
      { say: 'Etch, add, dope. That is the whole vocabulary of a fab. Next class, you put all of it in order and build a transistor.' },
    ],
    recap: [
      'Wet etches are isotropic, cheap and selective. Plasma etches are anisotropic and are used for small features.',
      'Thermal oxide grows into the silicon, CVD and ALD deposit films, and copper is electroplated into trenches and polished flat by CMP.',
      'Ion implantation sets the dopant depth by energy and the amount by dose. An anneal repairs the crystal and activates the dopants.',
      'Dose = I × t ÷ (q × A). The resist must survive the etch: time × the resist’s etch rate.',
    ],
    words: [
      { term: 'isotropic', means: 'acting equally in all directions, so an etch cuts sideways as well as down' },
      { term: 'anisotropic', means: 'acting in one direction, so an etch cuts straight down' },
      { term: 'selectivity', means: 'the ratio of the etch rate of the target film to the etch rate of what must stay' },
      { term: 'CVD', means: 'chemical vapor deposition: gases react to leave a film on the wafer' },
      { term: 'CMP', means: 'chemical-mechanical polishing, which flattens the wafer’s surface' },
      { term: 'ion implantation', means: 'shooting dopant ions into a wafer with an accelerator' },
      { term: 'anneal', means: 'heating a wafer to repair implant damage and activate the dopants' },
    ],
    homework: {
      deed: 'Sketch the cross-section after each of five process steps',
      how: 'On paper, draw a side view of a silicon wafer. Then draw it after: (1) growing 100 nm of oxide, (2) spinning on resist and patterning a 2 µm opening, (3) a wet etch of the oxide (show the undercut), (4) the same step done with a plasma etch (vertical walls), and (5) an implant through the opening. Label every layer.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'semi202-4',
    title: 'The Process Flow: A Transistor, Layer by Layer',
    minutes: 14,
    goals: [
      'Put the steps of building a transistor and its wiring in order',
      'Explain what makes the source and drain self-aligned',
      'Explain the thermal budget and why metals go on last',
    ],
    steps: [
      {
        say: 'You know the moves. Today we put them in order and build one transistor, layer by layer. Order is everything: each step sets up the next.',
        board: {
          title: 'SEMI 202 · Lesson 4: The process flow',
          lines: [
            'Isolation, wells, gate, source and drain',
            'Contacts and copper wiring',
            'Why the order cannot change',
            'Hundreds of steps, one wafer',
          ],
        },
      },
      { say: 'We build an n-channel transistor. In a real CMOS chip, p-channel transistors are built right beside it, with a second set of masks.' },
      {
        say: 'Start with a clean p-type wafer. First comes isolation, then the wells, then the thin insulator that goes under the gate.',
        board: {
          title: 'Front end, part 1',
          lines: [
            '1 Start: p-type wafer, RCA clean',
            '2 Isolation (STI): etch trenches, fill with oxide, CMP',
            '3 Implant the wells, then anneal',
            '4 Grow the gate oxide, 1 to 2 nm thin',
            '5 Deposit the gate layer on top',
          ],
        },
      },
      { say: 'Isolation first. Neighboring transistors must not talk, so shallow trenches are etched, filled with oxide and polished flat: shallow trench isolation.' },
      { say: 'The gate is next: a thin insulator over the silicon, and the gate on top. It is the most critical mask of the flow, with the smallest lines.' },
      { say: 'This is the classic planar flow. Leading chips use fins, a high-k insulator and a metal gate, with extra steps that SEMI 301 explains.' },
      {
        say: 'Now the clever step. The source and drain are implanted after the gate exists, so the gate itself acts as the mask.',
        board: {
          title: 'Front end, part 2',
          lines: [
            '6 Pattern and etch the gate (the critical litho step)',
            '7 Light implant, the extension, with the gate as mask',
            '8 Deposit oxide or nitride, etch it flat: sidewall spacers',
            '9 Heavy source/drain implant, then anneal',
            'The gate and spacers mask the ions: self-aligned',
          ],
        },
      },
      { say: 'Because the gate blocks the ions, source and drain line up with it automatically. No overlay error is possible. That is called self-aligned.' },
      {
        check: {
          ask: 'Why is the source and drain implant done after the gate is patterned, not before?',
          replies: [
            'Implants only work on bare resist',
            'The gate oxide needs the dopants first',
            'The gate blocks the ions, so source and drain line up with it automatically',
          ],
          right: 2,
          why: 'With the gate in place, the ions go in only beside it. The edges of source and drain are set by the gate itself, with no overlay error.',
        },
      },
      {
        lab: {
          title: 'A cutaway transistor',
          at: 0,
          intro: 'Come back to the demonstration table. I have a cutaway model of a finished transistor and its wiring, one layer at a time.',
          steps: [
            {
              do: 'Lift off the top metal layer',
              see: 'Below it are more copper lines, joined by copper vias, in layers of insulator. A modern chip has a dozen or more wiring layers like this.',
            },
            {
              do: 'Lift away the insulator',
              see: 'Tungsten plugs, a metal that fills deep holes and takes heat, reach the source, drain and gate. A thin silicide skin on the silicon cuts contact resistance.',
            },
            {
              do: 'Find the channel',
              ask: 'When the transistor is on, where does current flow?',
              replies: [
                'Through the gate, from top to bottom',
                'In a thin sheet under the gate oxide, between source and drain',
                'Through the wafer’s whole thickness',
              ],
              right: 1,
              why: 'The gate field draws a thin sheet of carriers just under the oxide. That channel joins source to drain. The wafer below it is just the body.',
            },
            {
              do: 'Look at the spacers',
              see: 'Thin walls hug the sides of the gate. They kept the heavy source and drain implant a small distance from the channel’s edge.',
            },
          ],
          record: 'In your own words: trace a path for current from one metal wire, through the transistor, to the next wire.',
          after: 'Every wire, plug, and region you just saw was printed, etched or implanted with the moves you now know.',
        },
      },
      { say: 'Now the wiring, the back end. Oxide covers everything and is polished flat. Contact holes are etched, filled with tungsten and polished again.' },
      {
        say: 'Then the copper. Trenches are etched into more oxide, lined, filled by electroplating and polished. That makes metal 1. The pair repeats upward.',
        board: {
          title: 'Back end',
          lines: [
            '10 Deposit oxide over the transistor, CMP it flat',
            '11 Etch contact holes, fill with tungsten, CMP',
            '12 Etch trenches, plate copper, CMP: metal 1',
            '13 Repeat with vias and trenches: metal 2, 3, …',
            '14 Passivation, then openings for the bond pads',
          ],
        },
      },
      { say: 'Wires get wider and thicker as you go up: fine local wires at the bottom and broad power lines on top. Then the wafer is finished and goes to test.' },
      { say: 'Why can’t you shuffle the order? Heat. The source and drain anneal runs near 1,000 degrees. Copper would drift into silicon; aluminum melts at 660.' },
      { say: 'So the rule is hottest steps first, metals last. This is the thermal budget: the heat a wafer can take before earlier work is ruined.' },
      {
        check: {
          ask: 'A new process step needs 950 °C for an hour. Where in the flow can it go?',
          replies: [
            'After the copper wiring is done',
            'Before any metal layers are laid down',
            'Only on the last day, after test',
            'Anywhere: heat never matters',
          ],
          right: 1,
          why: 'Copper and aluminum cannot take 950 °C, which would ruin the wiring. A hot step must come before the metals.',
        },
      },
      {
        solve: {
          title: 'Steps compound',
          prompt: 'A flow has 600 steps. Each goes right 99.9 % of the time, independently. What percent of wafers come through with no step ruined? (0.999⁶⁰⁰; ln 0.999 = −0.0010005)',
          answer: 54.9,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'The chance of surviving all 600 steps is 0.999 multiplied by itself 600 times.',
            'Use logs: 600 × ln 0.999 = 600 × (−0.0010005) = −0.6003. Then e^(−0.6003).',
          ],
          solution: '0.999⁶⁰⁰ = e^(600 × ln 0.999) = e^(−0.6003) = 0.549. So about 54.9 % of wafers survive.',
          after: 'Nearly half lost to steps that each work 99.9 % of the time. At 99.99 % per step, 94 % would survive.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do the hottest steps come first in the flow and the metal wiring last?',
          look: ['heat', 'copper', 'aluminum', 'thermal budget', 'anneal'],
          model: 'The anneal and other hot steps run near 1,000 degrees. Copper would diffuse into the silicon and aluminum would melt. So all the hot steps are done early, and the metals go on last, at lower temperatures. That total heat limit is the thermal budget.',
        },
      },
      { pause: PAUSE },
      { say: 'A wafer takes two or three months to travel these steps. Drop it on the last day and you lose them all. That is why we gown up. Good work today.' },
    ],
    recap: [
      'Front end: isolate with STI, implant wells, grow the thin gate oxide, deposit and etch the gate, then implant source and drain.',
      'The gate and its spacers mask the source and drain implant, so they are self-aligned with no overlay error.',
      'Back end: tungsten contacts, then copper metal layers made by trench, plate and CMP, repeated upward.',
      'Hot steps go first and metals last, because of the thermal budget. Many steps in a row make yield compound.',
    ],
    words: [
      { term: 'STI', means: 'shallow trench isolation: oxide-filled trenches that separate neighboring transistors' },
      { term: 'gate', means: 'the control electrode of a transistor, separated from the channel by thin oxide' },
      { term: 'spacer', means: 'a thin insulating wall on the side of the gate that sets the implant’s edge' },
      { term: 'self-aligned', means: 'lined up automatically because an existing feature acted as the mask' },
      { term: 'contact', means: 'a plug of metal, usually tungsten, from the first wire down to the silicon' },
      { term: 'thermal budget', means: 'the total heat a wafer can take before earlier work is damaged' },
    ],
    homework: {
      deed: 'Write the 14-step transistor flow from memory, then check it',
      how: 'Without notes, write the steps of building one transistor and its first wire, from the bare wafer to metal 1, in order. Then compare with the boards from this lesson (they are in your notebook). Mark the first step you put out of order. Finish with two sentences on why the metal goes on last.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'semi202-5',
    title: 'Practice: Clean-Room Numbers and Habits',
    minutes: 13,
    goals: [
      'Find the ISO class limit for any particle size with the ISO formula',
      'Turn a particle counter’s reading into a count per cubic meter and judge it',
      'Spot the gowning and handling mistakes people really make',
    ],
    steps: [
      {
        say: 'Unit two is practice. The same ideas as unit one, on real numbers, until you are sure. Today: clean-room math and clean-room habits.',
        board: {
          title: 'SEMI 202 · Lesson 5: Practice: clean-room numbers',
          lines: [
            'A worked case, then one with me, then one alone',
            'The ISO class formula',
            'Reading a particle counter',
            'The mistakes people really make',
          ],
        },
      },
      { say: 'Lesson one gave you one point: ISO 5 allows about 3,520 particles of half a micron per cubic meter. The standard gives a formula for every size.' },
      {
        say: 'The standard is ISO 14644-1. N is the class number and D the particle size in microns. The limit counts particles of size D and larger.',
        board: {
          title: 'The ISO 14644-1 formula',
          lines: [
            'Limit per m³ = 10^N × (0.1 ÷ D)^2.08',
            'N: the ISO class, 1 to 9 · D: size in µm',
            'Counts particles of size D and larger',
            'ISO 5 at 0.5 µm: 10⁵ × 0.2^2.08 ≈ 3,520',
            'Each class up allows ten times more',
          ],
        },
      },
      { say: 'Worked case: ISO 5 at 0.3 microns. 0.1 over 0.3 is 0.333. Raised to the power 2.08 that is 0.102. Times 10⁵ gives about 10,200 per cubic meter.' },
      { say: 'Notice the trap. Small particles are more common, so the limit at 0.3 microns is higher than at 0.5. Always say which size you mean.' },
      { say: 'Now one with me. Same formula, one class dirtier.' },
      {
        solve: {
          title: 'ISO 6 at half a micron',
          prompt: 'Use the ISO formula: limit per m³ = 10^N × (0.1 ÷ D)^2.08. What is the limit for ISO 6 at D = 0.5 µm, in particles per cubic meter?',
          answer: 35200,
          tolerance: 300,
          unit: 'particles per m³',
          accept: ['35,170'],
          hints: [
            'N = 6, so 10^N = 1,000,000. And 0.1 ÷ 0.5 = 0.2.',
            '0.2^2.08 ≈ 0.0352. Multiply by 1,000,000.',
          ],
          solution: '0.1 ÷ 0.5 = 0.2. 0.2^2.08 = 0.03517. Times 10⁶ = 35,170, which the standard’s table rounds to 35,200 per m³.',
          after: 'Ten times ISO 5’s 3,520, as it should be. That is your quick check.',
        },
      },
      { say: 'Each class step is a factor of ten. That makes quick checks easy: ISO 6 should be ten times ISO 5 at the same size, and it is.' },
      {
        check: {
          ask: 'At the same particle size, how many times more particles does ISO 7 allow than ISO 5?',
          replies: ['2 times', '10 times', '100 times'],
          right: 2,
          why: 'Each class up multiplies the limit by ten. Two classes up is 10 × 10 = 100 times.',
        },
      },
      {
        say: 'A counter does not read per cubic meter. It pulls a set volume of air, often one cubic foot, 28.3 liters, a minute. You do the conversion.',
        board: {
          title: 'Reading a particle counter',
          lines: [
            'Typical flow: 1 ft³/min = 28.3 L/min',
            'Count ÷ sampled volume = concentration',
            '1 m³ = 1,000 L = 35.3 ft³',
            'Sample many locations, not one',
            'Compare each to the class limit at that size',
          ],
        },
      },
      { say: 'Real certification samples many locations, set by the room’s floor area, and every one must pass. One lucky reading in a corner proves nothing.' },
      {
        lab: {
          title: 'Checking a clean bench',
          at: 0,
          intro: 'Come to the demonstration table. The counter sits inside a small clean bench. We will decide if this spot meets ISO 5.',
          steps: [
            {
              do: 'Sample one minute at the bench center',
              see: 'The counter pulls 28.3 liters and shows 52 particles of 0.5 µm and up, and 160 of 0.3 µm and up.',
            },
            {
              do: 'Convert the 0.5 µm count',
              ask: 'Fifty-two particles in 28.3 liters. About how many per cubic meter?',
              replies: ['About 1,840', 'About 52', 'About 18,400'],
              right: 0,
              why: 'A cubic meter is 1,000 L. 52 ÷ 28.3 × 1,000 = 1,837 per m³, under the ISO 5 limit of 3,520 at 0.5 µm.',
            },
            {
              do: 'Check the 0.3 µm count too',
              ask: '160 ÷ 28.3 × 1,000 is about 5,650 per m³. ISO 5 allows about 10,200 at 0.3 µm. Pass or fail?',
              replies: ['Pass at 0.3 µm', 'Fail at 0.3 µm'],
              right: 0,
              why: '5,650 is under 10,200. Both sizes pass at this spot, which is what a certifier would want to see.',
            },
            {
              do: 'Open the bench door and wave a hand',
              see: 'The count jumps into the hundreds for a few seconds, then falls as the downflow clears it. Movement near an open bench is a real source.',
            },
          ],
          record: 'In your own words: why is one good reading not enough to call a room ISO 5?',
          after: 'Sample, convert, compare, write it down. That is the daily work of a contamination-control technician.',
        },
      },
      {
        solve: {
          title: 'A two-minute sample',
          prompt: 'Now one on your own. A counter samples for 2 minutes at 28.3 L/min and counts 14 particles of 0.5 µm and larger. What is that per cubic meter?',
          answer: 247,
          tolerance: 3,
          unit: 'particles per m³',
          hints: [
            'Two minutes at 28.3 L/min is 56.6 liters of air.',
            '14 ÷ 56.6 L, then times 1,000 L per m³.',
          ],
          solution: 'Volume = 2 × 28.3 = 56.6 L. 14 ÷ 56.6 = 0.247 per liter. Times 1,000 = 247 per m³.',
          after: 'Under ISO 4’s 352 at 0.5 µm. A very clean spot, if the other locations agree.',
        },
      },
      {
        say: 'Now the habits. These are the mistakes people really make in their first months, and every one has cost a fab wafers.',
        board: {
          title: 'Mistakes people really make',
          lines: [
            'Touching the mask or hood, then a wafer',
            'Leaning over an open wafer pod or bench',
            'Ordinary paper, pencils, makeup: all shed',
            'Rushing: fast walking stirs the air',
            'Skipping the sticky mat or the air shower',
          ],
        },
      },
      { say: 'Clean-room paper and approved pens are allowed inside. Ordinary paper and pencils are not: they shed fibers and graphite dust.' },
      {
        check: {
          ask: 'Your glove touched your hood while you adjusted it. What is the right move?',
          replies: [
            'Wipe it on your suit and carry on',
            'Change the glove, or pull a fresh one over it, before touching anything else',
            'Keep going: gloves are only for chemicals',
          ],
          right: 1,
          why: 'A touched glove carries what it touched. Most fabs have you change or double-glove right away. It takes seconds and saves wafers.',
        },
      },
      { say: 'Check your own work the same way every time. Units first: liters or cubic feet? Size next: which particle size? Then compare to the limit.' },
      {
        explain: {
          ask: 'In your own words: why is the ISO limit at 0.3 µm higher than at 0.5 µm for the same class?',
          look: ['smaller', 'more common', 'and larger', 'limit', 'size'],
          model: 'The limit counts particles of a size and larger. Small particles are far more common in air, so a count from 0.3 µm up includes many more than a count from 0.5 µm up. The same cleanliness gives a bigger number at the smaller size.',
        },
      },
      { pause: PAUSE },
      { say: 'Good. Next we take the same practice to the litho bay: spin speeds, doses and focus.' },
    ],
    recap: [
      'ISO 14644-1: limit per m³ = 10^N × (0.1 ÷ D)^2.08, counting particles of size D and larger.',
      'Each ISO class up allows ten times more particles. ISO 5 at 0.5 µm is about 3,520 per m³.',
      'A counter reads a count in a sampled volume: divide by the liters, times 1,000, for per m³.',
      'Touching, leaning over wafers, shedding materials and rushing are the mistakes that really cost wafers.',
    ],
    words: [
      { term: 'ISO 14644-1', means: 'the international standard that sets clean-room classes by particle counts' },
      { term: 'particle counter', means: 'a laser instrument that counts airborne particles by size in a sampled volume' },
      { term: 'sampled volume', means: 'how much air the counter pulled, used to turn a count into a concentration' },
      { term: 'certification', means: 'the formal test, at many locations, that a clean room meets its class' },
      { term: 'double-gloving', means: 'wearing a second glove over the first so a touched outer glove can be changed fast' },
    ],
    homework: {
      deed: 'Build a spreadsheet of ISO clean-room limits for six particle sizes',
      how: 'In a free spreadsheet (Google Sheets, Excel or LibreOffice Calc), put ISO classes 3 to 8 down the side and particle sizes 0.1, 0.2, 0.3, 0.5, 1 and 5 µm across the top. In each cell use =10^N*(0.1/D)^2.08. Check two cells against known values: ISO 5 at 0.5 µm ≈ 3,520 and ISO 7 at 0.5 µm ≈ 352,000. (The standard leaves some cells blank because the counts are too small or large to measure well; you may fill them all.) Save the file and write one sentence on what you notice down a column.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'semi202-6',
    title: 'Practice: Lithography by the Numbers',
    minutes: 13,
    goals: [
      'Predict resist thickness when the spin speed changes',
      'Work out exposure time from the dose and the lamp’s intensity',
      'Use depth of focus to see why a flat wafer matters',
    ],
    steps: [
      {
        say: 'Back to the litho bay, with numbers this time. Three calculations a litho technician or engineer does every week.',
        board: {
          title: 'SEMI 202 · Lesson 6: Practice: litho numbers',
          lines: [
            'Spin speed and resist thickness',
            'Exposure dose and time',
            'Depth of focus',
            'Reading a focus-exposure matrix',
          ],
        },
      },
      {
        say: 'Start with spin coating. From lesson two: faster spin, thinner film. The rule of thumb is thickness goes as one over the square root of speed.',
        board: {
          title: 'Spin speed',
          lines: [
            't ∝ 1 ÷ √ω',
            't₂ = t₁ × √(ω₁ ÷ ω₂)',
            'Doubling the speed: about 0.71 × the thickness',
            'Resist datasheets give a spin curve: use it',
            'Viscosity and solvent shift the whole curve',
          ],
        },
      },
      { say: 'Worked case. 1.20 microns at 3,000 rpm. At 4,500: the ratio is 3,000 over 4,500, or 0.667. Its square root is 0.816. 1.20 × 0.816 is 0.98 microns.' },
      {
        solve: {
          title: 'Spin speed for a thinner film',
          prompt: 'A resist gives 1.00 µm at 2,000 rpm. You need 0.80 µm. Using t ∝ 1 ÷ √ω, what spin speed do you set, in rpm?',
          answer: 3125,
          tolerance: 20,
          unit: 'rpm',
          accept: ['3,125'],
          hints: [
            'Turn the rule around: ω₂ = ω₁ × (t₁ ÷ t₂)².',
            't₁ ÷ t₂ = 1.00 ÷ 0.80 = 1.25. Square it, then multiply by 2,000.',
          ],
          solution: 'ω₂ = ω₁ × (t₁ ÷ t₂)² = 2,000 × (1.25)² = 2,000 × 1.5625 = 3,125 rpm.',
          after: 'Faster spin, thinner film. The direction checks out.',
        },
      },
      { say: 'Check your answer by direction. You wanted a thinner film, so the speed had to go up. If your answer is slower, you flipped the ratio.' },
      { say: 'In the bay you would then check the spin curve on the resist’s datasheet. The rule of thumb gets you close; the datasheet gets you exact.' },
      {
        say: 'Next, dose. Resist needs a set energy per area to clear. That is the dose, in millijoules per square centimeter.',
        board: {
          title: 'Exposure dose',
          lines: [
            'Dose (mJ/cm²) = intensity (mW/cm²) × time (s)',
            'Datasheet: the “dose to clear” for that resist',
            'Too little: resist left in the openings',
            'Too much: resist lines shrink, holes grow',
            'Lamps age: intensity is measured every day',
          ],
        },
      },
      {
        solve: {
          title: 'Exposure time',
          prompt: 'An i-line aligner measures 25 mW/cm² at the wafer. The resist needs a dose of 150 mJ/cm². How many seconds of exposure do you set?',
          answer: 6,
          tolerance: 0.05,
          unit: 's',
          hints: [
            'Dose = intensity × time, so time = dose ÷ intensity.',
            'A milliwatt is a millijoule each second: 150 ÷ 25.',
          ],
          solution: 'Time = dose ÷ intensity = 150 mJ/cm² ÷ 25 mW/cm² = 6.0 s.',
          after: 'Six seconds. mJ over mW leaves seconds, which is your unit check.',
        },
      },
      { say: 'Many tools take a dose and work out the time themselves from a light sensor. You still check the math, because a sensor can drift too.' },
      {
        check: {
          ask: 'The lamp’s intensity has dropped 10 % with age. To give the same dose, the exposure time must...',
          replies: ['Drop about 10 %', 'Rise about 11 %', 'Stay the same'],
          right: 1,
          why: 'Time = dose ÷ intensity. With 0.90 of the intensity, time grows by 1 ÷ 0.90 = 1.11, about 11 % longer.',
        },
      },
      {
        say: 'Now focus. A lens prints sharp only within a thin slab of height. That is the depth of focus, and it shrinks fast as NA grows.',
        board: {
          title: 'Depth of focus',
          lines: [
            'DOF = k₂ × λ ÷ NA²',
            'k₂ is about 0.5 to 1, set by the process',
            '193 nm, NA 1.35, k₂ 0.5: about 53 nm',
            'Wafer bow, the layer below and the resist must fit',
            'That is why CMP makes every layer flat',
          ],
        },
      },
      { say: 'About fifty nanometers. Wafer bow or a bump from the layer below can use all of it. A thinner resist helps too: less of it must stay in focus.' },
      {
        lab: {
          title: 'Reading a focus-exposure matrix',
          at: 1,
          intro: 'Come to the lithography bay. Mireille exposed one wafer in a grid: focus changes across it, dose changes down it.',
          steps: [
            {
              do: 'Look at the matrix under the microscope',
              see: 'Each square is one setting. In the middle the lines are crisp. Toward the edges they blur, thin out, or vanish.',
            },
            {
              do: 'Read the line widths at best focus',
              ask: 'Target 250 nm. Down the dose column at best focus: 290, 268, 251, 233, 214 nm. Which dose row is best?',
              replies: ['Row 1', 'Row 3', 'Row 5'],
              right: 1,
              why: 'Row 3 gave 251 nm, one off target. With positive resist, more dose clears more resist, so the resist lines thin as dose rises.',
            },
            {
              do: 'Count the good squares',
              see: 'Squares within ±10 % of 250 nm form a rough oval in the middle of the grid. That oval is the process window.',
            },
            {
              do: 'Choose the production setting',
              ask: 'Where in the window should production run?',
              replies: ['At its center', 'At its edge, to save time', 'Anywhere inside it'],
              right: 0,
              why: 'Doses drift and wafers are not perfectly flat. The center leaves the most margin on every side.',
            },
          ],
          record: 'In your own words: what is a process window, and why aim for its center?',
          after: 'Every new litho layer starts with a matrix like this. Engineers call it a FEM.',
        },
      },
      {
        say: 'The mistakes people really make here: mixing mW and mJ, using minutes where seconds belong, and trusting last week’s lamp reading.',
        board: {
          title: 'Check your own work',
          lines: [
            'Units: mW × s = mJ',
            'Direction: a thinner film needs a faster spin',
            'Size: about a micron of resist, tens of nm of focus',
            'Write the datasheet value beside your answer',
          ],
        },
      },
      {
        solve: {
          title: 'Depth of focus for EUV',
          prompt: 'One on your own. An EUV scanner uses λ = 13.5 nm and NA = 0.33. Take k₂ = 0.5. What is the depth of focus, in nm? (DOF = k₂ × λ ÷ NA²)',
          answer: 62,
          tolerance: 0.5,
          unit: 'nm',
          hints: [
            'Square the NA first: 0.33 × 0.33 = 0.1089.',
            'k₂ × λ = 0.5 × 13.5 = 6.75. Divide by 0.1089.',
          ],
          solution: 'NA² = 0.1089. DOF = 0.5 × 13.5 ÷ 0.1089 = 6.75 ÷ 0.1089 = 62.0 nm.',
          after: 'High-NA EUV, at NA 0.55, cuts it to about 22 nm. Flatness gets even harder.',
        },
      },
      { say: 'Scanners fight this by mapping each wafer’s height with light before exposing it, then adjusting focus field by field as they print.' },
      {
        check: {
          ask: 'Your resist came out 8 % too thick. Which fix belongs at the coater?',
          replies: ['Raise the spin speed', 'Lower the exposure dose', 'Use a longer wavelength'],
          right: 0,
          why: 'Thickness is set at the coater by spin speed. A faster spin thins the film. The dose and the light are separate knobs for later steps.',
        },
      },
      {
        note: {
          prompt: 'Write today’s three litho formulas with their units, and one mistake to watch for in each.',
          example: 't₂ = t₁ √(ω₁/ω₂): do not flip the ratio. Time = dose ÷ intensity: mJ over mW gives seconds. DOF = k₂λ/NA²: square the NA.',
        },
      },
      { pause: PAUSE },
      { say: 'Good work. Next we plan etches and films the way an engineer does, before anyone touches a tool.' },
    ],
    recap: [
      'Resist thickness goes as 1 ÷ √(spin speed): t₂ = t₁ × √(ω₁ ÷ ω₂).',
      'Exposure time = dose ÷ intensity. mJ/cm² over mW/cm² gives seconds. An aging lamp needs more time.',
      'Depth of focus = k₂ λ ÷ NA². It is tens of nanometers today, which is why every layer is polished flat.',
      'A focus-exposure matrix maps the process window, and production runs at its center.',
    ],
    words: [
      { term: 'spin curve', means: 'a resist datasheet’s chart of film thickness against spin speed' },
      { term: 'dose', means: 'light energy delivered per area, in mJ/cm²' },
      { term: 'dose to clear', means: 'the least dose that fully clears an exposed positive resist' },
      { term: 'depth of focus', means: 'the range of heights over which the lens prints sharply' },
      { term: 'focus-exposure matrix', means: 'one wafer exposed across a grid of focus and dose settings, called a FEM' },
      { term: 'process window', means: 'the range of settings that all print within spec' },
    ],
    homework: {
      deed: 'Build a three-part litho calculator in a spreadsheet',
      how: 'In a free spreadsheet, make three small labeled blocks. 1) Spin: inputs t₁, ω₁ and ω₂; output t₂ = t₁*SQRT(ω₁/ω₂). 2) Dose: inputs dose (mJ/cm²) and intensity (mW/cm²); output time in seconds. 3) Depth of focus: inputs k₂, λ and NA; output k₂*λ/NA^2. Test each block with today’s cases (0.98 µm, 6.0 s, 53 nm and 62 nm). Write the units next to every input. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'semi202-7',
    title: 'Practice: Etch and Film Recipes',
    minutes: 13,
    goals: [
      'Work out etch time with overetch, and what it costs the layer below',
      'Compute a film’s nonuniformity from a thickness map',
      'Plan a thermal oxide and the silicon it consumes',
    ],
    steps: [
      {
        say: 'Today you plan etches and films the way an engineer does before touching a tool: times, margins and maps.',
        board: {
          title: 'SEMI 202 · Lesson 7: Practice: etch and films',
          lines: [
            'Etch time with overetch',
            'What the layer below loses',
            'Uniformity from a thickness map',
            'Oxide growth and silicon consumed',
          ],
        },
      },
      {
        say: 'Etch time is simple. The trap is the overetch: a film is never equally thick everywhere, so you etch a little longer to clear it all.',
        board: {
          title: 'Etch time',
          lines: [
            'Main etch time = thickness ÷ etch rate',
            'Overetch: extra time, often 10 to 50 %',
            'During overetch the layer below is exposed',
            'Loss below = overetch time × its etch rate',
            'Endpoint detection watches the plasma’s glow',
          ],
        },
      },
      { say: 'Worked case. 400 nm of polysilicon at 200 nm a minute takes 2.0 minutes. Add 30 % overetch: 0.6 minutes more.' },
      { say: 'During that 0.6 minutes the gate oxide underneath is exposed. If oxide etches at 2 nm a minute, you lose 1.2 nm. A thin gate oxide cannot spare much.' },
      { say: 'Now yours, with the same three steps: main time, overetch time, then the loss in the layer below.' },
      {
        solve: {
          title: 'Silicon lost in an oxide etch',
          prompt: 'You etch 600 nm of oxide at 250 nm/min, with 20 % overetch. In this plasma the silicon underneath etches at 15 nm/min. How much silicon is lost during the overetch, in nm?',
          answer: 7.2,
          tolerance: 0.1,
          unit: 'nm',
          hints: [
            'Main time = 600 ÷ 250 = 2.4 min. The overetch is 20 % of that.',
            'Overetch = 0.48 min. Silicon lost = 0.48 × 15.',
          ],
          solution: 'Main time = 600 ÷ 250 = 2.4 min. Overetch = 0.2 × 2.4 = 0.48 min. Silicon lost = 0.48 × 15 = 7.2 nm.',
          after: 'Selectivity of oxide to silicon here is 250 ÷ 15, about 17. Better selectivity, less loss.',
        },
      },
      {
        check: {
          ask: 'Why does an etch recipe include overetch at all?',
          replies: [
            'To make the walls slanted',
            'The film varies in thickness, so some spots clear later than others',
            'To warm the wafer for the next step',
          ],
          right: 1,
          why: 'Films are a little thicker in some places, and etch rates vary across the wafer. The extra time clears the slowest spot.',
        },
      },
      { say: 'Endpoint helps. The plasma glows, and its color shifts when the film runs out. The tool watches one wavelength, then adds the overetch.' },
      {
        say: 'No film is perfectly even. A thickness map at many points says how even. Fabs quote one number for it, so you must know which formula.',
        board: {
          title: 'Uniformity',
          lines: [
            'Measure thickness at many points: 9, 49 or more',
            'Mean = the average of all points',
            'Nonuniformity = (max − min) ÷ (2 × mean)',
            'Also quoted as 1σ ÷ mean: say which',
            'The edge is usually the worst',
          ],
        },
      },
      {
        lab: {
          title: 'Mapping a film’s thickness',
          at: 0,
          intro: 'Come to the demonstration table. A reflectometer bounces light off a film and reads its thickness. We will map an oxide wafer.',
          steps: [
            {
              do: 'Measure the center',
              see: 'The reflected spectrum shows ripples. The tool fits them and reads 101.8 nm of oxide.',
            },
            {
              do: 'Measure four points near the edge',
              see: 'The readings are 99.1, 98.6, 100.4 and 97.9 nm. The edge runs a little thin, as it often does.',
            },
            {
              do: 'Work out the nonuniformity',
              ask: 'Max 101.8, min 97.9, mean 99.6 nm. What is (max − min) ÷ (2 × mean)?',
              replies: ['About 2.0 %', 'About 3.9 %', 'About 0.4 %'],
              right: 0,
              why: '101.8 − 97.9 = 3.9. Divided by 2 × 99.6 = 199.2 gives 0.0196, about 2.0 %. Without the 2 you would say 3.9 %, so name your formula.',
            },
            {
              do: 'Compare with the spec',
              ask: 'The spec is 100 nm ± 3 %. Does every point pass?',
              replies: ['Yes: all are between 97 and 103 nm', 'No: 97.9 nm fails'],
              right: 0,
              why: '3 % of 100 nm is 3 nm, so 97 to 103 nm passes. The lowest point, 97.9 nm, is inside, but near the edge. Keep watching it.',
            },
          ],
          record: 'In your own words: why measure many points, not just the center?',
          after: 'Fabs map films after every deposition and many etches. The map often shows a problem before any single number does.',
        },
      },
      {
        say: 'Last, growing oxide. From lesson three: thermal oxide grows into the wafer, and 44 % of its thickness used to be silicon.',
        board: {
          title: 'Planning a thermal oxide',
          lines: [
            'Silicon consumed = 0.44 × oxide thickness',
            'The top rises by 0.56 × oxide thickness',
            'Dry O₂: slow and dense, for thin gate oxides',
            'Steam: many times faster, for thick oxides',
            'Growth slows as the oxide gets thicker',
          ],
        },
      },
      {
        solve: {
          title: 'Silicon consumed',
          prompt: 'You grow 250 nm of thermal oxide. How many nanometers of the original silicon does it consume? (Silicon consumed = 0.44 × oxide thickness)',
          answer: 110,
          unit: 'nm',
          hints: [
            'Multiply the oxide thickness by 0.44.',
            '0.44 × 250.',
          ],
          solution: 'Silicon consumed = 0.44 × 250 = 110 nm. The other 140 nm of the oxide stands above the old surface.',
          after: 'Right. 110 down into the wafer, 140 up above it.',
        },
      },
      { say: 'That matters for the next layer. Where oxide grew in only some areas, it stands 140 nm above the old surface, and the next film must cover that step.' },
      { say: 'The mistakes people really make: forgetting the overetch, using the wrong layer’s etch rate, and quoting a uniformity without its formula.' },
      { say: 'Check your own work with a sketch. Draw the stack before and after, with a number on every layer. If the sketch looks wrong, the math usually is.' },
      {
        check: {
          ask: 'Two engineers report the same thickness map as 2 % and 4 % nonuniformity. What most likely happened?',
          replies: [
            'One divided by 2 × mean, the other by the mean alone',
            'One measured the wrong wafer',
            'The tool is broken',
          ],
          right: 0,
          why: '(max − min) ÷ (2 × mean) is exactly half of (max − min) ÷ mean. Same data, two formulas. That is why you always name yours.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does overetch cost, and why do you still need it?',
          look: ['thickness', 'varies', 'exposed', 'layer below', 'selectivity'],
          model: 'A film is not equally thick everywhere and etch rates vary, so some spots clear later. Overetch clears them. The cost is that the layer below is exposed during that time and loses some thickness, which a good selectivity keeps small.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the last practice lesson: implants and sheet resistance, and the slips that waste a whole lot of wafers.' },
    ],
    recap: [
      'Etch time = thickness ÷ rate, plus an overetch, often 10 to 50 %, to clear the thickest spots.',
      'During overetch the layer below is exposed: its loss = overetch time × its etch rate.',
      'Nonuniformity = (max − min) ÷ (2 × mean) is one common formula. Always say which you use.',
      'Thermal oxide consumes 0.44 of its thickness in silicon and rises 0.56 above the old surface.',
    ],
    words: [
      { term: 'overetch', means: 'extra etch time past the main etch, to clear the film everywhere' },
      { term: 'endpoint detection', means: 'watching the plasma’s light to tell when a film has cleared' },
      { term: 'nonuniformity', means: 'how much a film’s thickness varies across the wafer, as a percent' },
      { term: 'reflectometer', means: 'a tool that reads a thin film’s thickness from the light it reflects' },
      { term: 'thickness map', means: 'thickness measured at many set points across a wafer' },
    ],
    homework: {
      deed: 'Write an etch recipe sheet with times and losses for three films',
      how: 'On one page, plan three etches. (a) 300 nm nitride at 120 nm/min, 25 % overetch, oxide below etches at 30 nm/min. (b) 800 nm oxide at 400 nm/min, 15 % overetch, silicon below at 20 nm/min. (c) 200 nm polysilicon at 150 nm/min, 40 % overetch, oxide below at 3 nm/min. For each write the main time, overetch time, total time and loss in the layer below. Check (a): 2.5 min + 0.625 min, and 18.75 nm of oxide lost. Circle the etch whose loss worries you most and say why in one sentence.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'semi202-8',
    title: 'Practice: Implants, Anneals and Sheet Resistance',
    minutes: 13,
    goals: [
      'Set an implant time from a dose, and sheet resistance from resistivity',
      'Size a doped resistor by counting squares',
      'Catch the four-point probe mistakes that waste wafers',
    ],
    steps: [
      {
        say: 'Last practice lesson. Doped layers: setting the implant, predicting the layer, and measuring it without fooling yourself.',
        board: {
          title: 'SEMI 202 · Lesson 8: Practice: doped layers',
          lines: [
            'Implant time from dose',
            'Sheet resistance from resistivity and depth',
            'Counting squares: a doped resistor',
            'Probe mistakes, and checking your work',
          ],
        },
      },
      { say: 'Lesson three gave you dose = I × t ÷ (q × A). Today we run it backward, the way a recipe is set: you know the dose and need the time.' },
      {
        solve: {
          title: 'Implant time',
          prompt: 'You need a dose of 5 × 10¹⁴ ions/cm² on a 300 mm wafer (area 707 cm²), with a 5.0 mA beam of singly charged ions. Assume all the beam lands on the wafer. How many seconds? (q = 1.602 × 10⁻¹⁹ C)',
          answer: 11.3,
          tolerance: 0.1,
          unit: 's',
          hints: [
            'Turn it around: t = dose × q × A ÷ I.',
            '5 × 10¹⁴ × 1.602 × 10⁻¹⁹ = 8.01 × 10⁻⁵. Times 707, then divide by 0.0050 A.',
          ],
          solution: 't = dose × q × A ÷ I = 5 × 10¹⁴ × 1.602 × 10⁻¹⁹ × 707 ÷ 0.0050 = 0.0566 ÷ 0.0050 = 11.3 s.',
          after: 'About eleven seconds of beam. Real tools take longer, because they scan and the beam is not always on the wafer.',
        },
      },
      { say: 'Real implanters scan the beam or the wafer so every spot gets the same dose. The tool counts charge all the time and stops at the set dose.' },
      {
        say: 'Sheet resistance is what the probe measures. It is the layer’s resistivity divided by its thickness: the junction depth, for an implant.',
        board: {
          title: 'Sheet resistance',
          lines: [
            'Rs = ρ ÷ t, in ohms per square',
            'For an implant, t is the junction depth',
            'Put t in cm when ρ is in Ω·cm',
            '1 µm = 10⁻⁴ cm',
            'Four-point probe: Rs = 4.532 × V ÷ I',
          ],
        },
      },
      { say: 'Worked case. Resistivity 0.002 ohm-centimeters, depth 0.2 microns. That is 2 × 10⁻⁵ centimeters. 0.002 ÷ (2 × 10⁻⁵) = 100 ohms per square.' },
      { say: 'Notice the units: ohm-centimeters divided by centimeters leaves ohms. If the units do not come out right, the number will not either.' },
      {
        say: 'Why per square? A square of any size has the same resistance. So a resistor is its number of squares times Rs.',
        board: {
          title: 'Counting squares',
          lines: [
            'Squares = length ÷ width',
            'R = Rs × L ÷ W',
            '10 µm × 10 µm and 1 mm × 1 mm: both one square',
            'Contacts and bends add a little: ignore them today',
            'Chip designers size resistors this way',
          ],
        },
      },
      {
        solve: {
          title: 'A 10 kΩ resistor',
          prompt: 'A doped layer has Rs = 250 Ω/sq. You need a 10 kΩ resistor that is 2 µm wide. How long must it be, in µm?',
          answer: 80,
          unit: 'µm',
          hints: [
            'Squares needed = R ÷ Rs = 10,000 ÷ 250.',
            '40 squares, each 2 µm wide and 2 µm long.',
          ],
          solution: 'Squares = 10,000 ÷ 250 = 40. Length = 40 × 2 µm = 80 µm.',
          after: 'Eighty microns. Long resistors are often folded back and forth like a snake to fit.',
        },
      },
      {
        check: {
          ask: 'A resistor is 100 µm long and 5 µm wide in a 50 Ω/sq layer. What is its resistance?',
          replies: ['250 Ω', '1,000 Ω', '10,000 Ω'],
          right: 1,
          why: '100 ÷ 5 = 20 squares. 20 × 50 Ω = 1,000 Ω.',
        },
      },
      {
        lab: {
          title: 'Probe mistakes, made on purpose',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has an annealed wafer, and he will make the mistakes new techs make so you can spot them.',
          steps: [
            {
              do: 'Take a correct reading at the center',
              see: 'He forces 1.00 mA and reads 11.0 mV. Rs = 4.532 × 11.0 ÷ 1.00 = 49.9 ohms per square, right on the 50 target.',
            },
            {
              do: 'Probe right at the wafer’s edge',
              see: 'The reading jumps to about 60. Near an edge the current cannot spread out fully, so the simple 4.532 factor no longer holds.',
            },
            {
              do: 'Forget the 4.532',
              ask: 'A new tech reports V ÷ I = 11.0 as the sheet resistance. What is wrong?',
              replies: [
                'Nothing: V ÷ I is Rs',
                'The 4.532 factor is missing: Rs is about 50, not 11',
                'The current should be doubled',
              ],
              right: 1,
              why: 'For a thin layer on a large wafer, Rs = 4.532 × V ÷ I. Leaving it out reports a layer more than four times better than it is.',
            },
            {
              do: 'Probe a wafer that skipped the anneal',
              ask: 'It reads 4,000 ohms per square against a 50 target. Most likely cause?',
              replies: ['The anneal was skipped or failed', 'The dose was far too high', 'The layer is fine'],
              right: 0,
              why: 'Without the anneal most dopants are inactive and the crystal is damaged, so resistance is very high. Too much dose would make it lower, not higher.',
            },
          ],
          record: 'In your own words: list three ways a sheet-resistance reading can be wrong.',
          after: 'A fab trusts this number on every lot, so the person taking it must know every way it can lie.',
        },
      },
      {
        say: 'Here is the list from real lines. Most are unit slips, and a unit slip is usually a factor of ten thousand. That size is your clue.',
        board: {
          title: 'Mistakes people really make',
          lines: [
            'Microns left in when ρ is in Ω·cm: off by 10⁴',
            'Missing the 4.532 factor',
            'Probing near the edge or on a scratch',
            'Mixing up dose (per cm²) and total ions',
            'Forgetting the anneal',
          ],
        },
      },
      { say: 'Write the expected size next to every answer before you trust it. It takes a second and catches most slips.' },
      { say: 'So check the size. Implanted layers run from a few to a few thousand ohms per square. A result near a million, or below one, means a unit went wrong.' },
      {
        solve: {
          title: 'A shallow layer',
          prompt: 'One on your own. An annealed layer has resistivity 0.0008 Ω·cm and junction depth 0.05 µm. What is its sheet resistance, in ohms per square?',
          answer: 160,
          unit: 'Ω/sq',
          hints: [
            'Convert the depth: 0.05 µm = 0.05 × 10⁻⁴ cm = 5 × 10⁻⁶ cm.',
            'Rs = 0.0008 ÷ (5 × 10⁻⁶).',
          ],
          solution: 'Depth = 0.05 µm = 5 × 10⁻⁶ cm. Rs = ρ ÷ t = 0.0008 ÷ 0.000005 = 160 Ω/sq.',
          after: 'Right, and in the expected range. A shallow layer has fewer carriers per area, so higher Rs.',
        },
      },
      { say: 'You are now doing the same math the probe station’s software does. When the two disagree, find out why before you sign off on a lot.' },
      {
        check: {
          ask: 'Your answer for an implanted layer comes out 1,600,000 ohms per square. What do you check first?',
          replies: [
            'Whether you converted microns to centimeters',
            'Whether the wafer is round',
            'Whether the probe tips are gold',
          ],
          right: 0,
          why: 'A result ten thousand times too big is the classic sign of leaving the depth in microns. 1 µm = 10⁻⁴ cm.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist of three things to check before you report a sheet resistance.',
          example: '1) Depth in cm, not µm. 2) The 4.532 factor is in. 3) The reading is away from the edge and the wafer was annealed.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends practice. Next unit is the job itself: the lot and its traveler, control charts, safety and a real excursion.' },
    ],
    recap: [
      'Implant time = dose × q × A ÷ I, for singly charged ions.',
      'Rs = ρ ÷ t with t in cm. A resistor is Rs × L ÷ W: count the squares.',
      'Rs = 4.532 × V ÷ I on a four-point probe, away from the edge, on an annealed wafer.',
      'A result off by about 10⁴ is almost always microns left in where centimeters belong.',
    ],
    words: [
      { term: 'sheet resistance', means: 'Rs, the resistance of one square of a thin layer, in ohms per square' },
      { term: 'junction depth', means: 'how deep an implanted layer reaches before the doping type changes' },
      { term: 'squares', means: 'length ÷ width of a resistor; times Rs gives its resistance' },
      { term: 'four-point probe', means: 'four tips in a row: two force a current, two read the voltage' },
      { term: 'geometry factor', means: 'the 4.532 that turns V ÷ I into Rs for a thin layer on a large wafer' },
    ],
    homework: {
      deed: 'Design three doped resistors and draw them to scale',
      how: 'Use a layer with Rs = 120 Ω/sq. Design resistors of 1 kΩ, 4.8 kΩ and 24 kΩ, each 3 µm wide: find the squares and the length for each. Then work backward from your lengths to the resistance, to check. On graph paper, draw each one to scale (one paper square = 3 µm), folding the long one into a snake. You should find about 25 µm, 120 µm and 600 µm. Photograph or keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'semi202-9',
    title: 'On the Job: The Lot, the Traveler and the Shift',
    minutes: 13,
    goals: [
      'Read a lot’s traveler: its steps, recipes, specs and actions',
      'Decide whether a lot moves on, goes on hold, or needs an engineer',
      'Write a clear shift handoff about a lot',
    ],
    steps: [
      {
        say: 'Unit three is the job. I worked these shifts for twenty years. Today you start one: a lot arrives, and you decide what happens to it.',
        board: {
          title: 'SEMI 202 · Lesson 9: The lot and the traveler',
          lines: [
            'Lots, pods and the MES',
            'The traveler: every step, recipe and spec',
            'Move, hold, or call the engineer',
            'The shift handoff',
          ],
        },
      },
      { say: 'A lot is a group of wafers that travel together, up to 25 in one pod. Each lot has an ID, and every step it takes is logged.' },
      { say: 'Wafers stay in their slots, so each wafer has a lot and a slot number. A problem can be traced back to a single wafer and every tool it saw.' },
      {
        say: 'The fab’s software is the MES, the manufacturing execution system. It holds each lot’s route: the steps in order, with tool, recipe and spec.',
        board: {
          title: 'One step of a traveler',
          lines: [
            'Step 0340: Gate oxide, dry O₂',
            'Tool: any qualified furnace in group FUR-OX',
            'Recipe: GOX-18A (time, temperature, gases)',
            'Measure: thickness, 9 sites, 1 wafer per lot',
            'Spec: 1.80 nm ± 0.06 · If out: HOLD',
          ],
        },
      },
      { say: 'In smaller fabs and labs this is a paper traveler that rides with the lot. In big fabs it lives in the MES. Either way, you never skip a line.' },
      { say: 'Tools run only qualified recipes. You never edit a recipe on the fly. A change goes through the engineer and a written change-control process.' },
      {
        check: {
          ask: 'The recipe the traveler names is not on the tool, but a similar one is. What do you do?',
          replies: [
            'Run the similar recipe: it is close enough',
            'Stop and call the engineer: only the named, qualified recipe may run',
            'Edit the similar recipe to match',
          ],
          right: 1,
          why: 'A recipe is qualified by data. “Close enough” has scrapped many lots. The engineer either finds the right recipe or makes a controlled change.',
        },
      },
      {
        say: 'After a step comes a measurement, and you decide. There are only three answers, and the traveler usually tells you which.',
        board: {
          title: 'Move, hold or escalate',
          lines: [
            'In spec: move the lot to its next step',
            'Out of spec: put it on hold, with a reason code',
            'On hold, nobody moves it until it is dispositioned',
            'Unclear or unsafe: call the engineer on duty',
            'Never “fix” data to make a lot pass',
          ],
        },
      },
      { say: 'Tonight’s case. Lot A2417, 25 wafers, at an oxide step. Spec: 100 nanometers, plus or minus 3. The tool reports nine sites on the test wafer.' },
      {
        solve: {
          title: 'The nine-site mean',
          prompt: 'Lot A2417’s nine sites read 103.1, 104.0, 103.6, 103.2, 103.9, 103.4, 103.3, 103.8 and 103.2 nm. What is the mean, in nm?',
          answer: 103.5,
          tolerance: 0.05,
          unit: 'nm',
          hints: [
            'Add all nine readings, then divide by 9.',
            'The sum is 931.5 nm.',
          ],
          solution: 'Sum = 931.5 nm. Mean = 931.5 ÷ 9 = 103.5 nm. The spec allows 97 to 103 nm.',
          after: '103.5 against an upper limit of 103. Out of spec, and every site is above 103.',
        },
      },
      {
        check: {
          ask: 'Mean 103.5 nm, spec 100 ± 3 nm. What do you do with lot A2417?',
          replies: [
            'Move it on: 0.5 nm over is close',
            'Hold it with a reason code, and tell the engineer',
            'Re-measure other wafers until one passes',
          ],
          right: 1,
          why: 'Out of spec means hold. The engineer decides what happens next, with the data in front of them. That is the system working.',
        },
      },
      { say: 'Re-measuring until you get a pass is the classic ethical trap. It hides a real problem from the customer. Fabs treat it as falsifying data.' },
      { say: 'The engineer then dispositions the lot. A slightly thick oxide may be released if later steps can take it, or the lot may be scrapped.' },
      {
        say: 'Your shift ends at six. A good handoff says what, where, the numbers, what you did and what comes next. The next shift should never guess.',
        board: {
          title: 'The shift handoff',
          lines: [
            'Which lot, which step, which tool',
            'The numbers and the spec',
            'What you did: hold, reason code, who you told',
            'What the next shift must do, and by when',
            'Short, plain, and in the shift log',
          ],
        },
      },
      {
        code: {
          title: 'Your shift handoff',
          kind: 'write',
          prompt: 'Write the handoff note for lot A2417 for the next shift’s log, following the board. Give the lot, the numbers, the spec, what you did and what they must do next.',
          starter: '',
          tests: [
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'Names the lot, A2417', uses: 'A2417' },
            { name: 'Gives the measured mean, 103.5', uses: '103\\.5' },
            { name: 'Gives the spec', uses: '100\\s*(±|\\+/-|plus or minus)\\s*3|97\\s*(to|-|–)\\s*103', flags: 'i' },
            { name: 'Says the lot is on hold', uses: 'hold', flags: 'i' },
            { name: 'Says who was told or must decide', uses: 'engineer', flags: 'i' },
          ],
          hints: [
            'Start with the lot and the step: “Lot A2417, oxide step, furnace …”.',
            'Then the numbers against the spec, what you did (hold, reason code, who you told), and what the next shift must watch for.',
          ],
          solution: 'Lot A2417 (25 wafers), oxide step, furnace FUR-OX-3. Nine-site mean 103.5 nm against a spec of 100 ± 3 nm; all sites above 103. Put the lot on hold, reason code OOS-THK, at 4:40 a.m. Told Dana, the process engineer on call, by phone and in the log. Next shift: do not move the lot. Dana will disposition it by 10 a.m. Run the furnace monitor wafer before the next oxide lot.',
          review: 'Clear and complete: lot, step, tool, numbers against spec, the action taken, who was told, and a concrete next step with a time.',
          after: 'That is a handoff the next shift can act on without calling you at home.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is re-measuring until a lot passes so dangerous?',
          look: ['hides', 'problem', 'data', 'customer', 'trust'],
          model: 'It hides a real problem. The tool may be drifting and every later lot will be hurt too, and bad chips can reach a customer. It also breaks trust in the data, which the whole fab runs on. A hold costs hours; hidden data can cost much more.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the charts that tell you a tool is drifting before a lot ever goes out of spec.' },
    ],
    recap: [
      'A lot of up to 25 wafers follows a route in the MES, or a paper traveler: every step with its tool, recipe and spec.',
      'Run only the named, qualified recipe. In spec: move. Out of spec: hold with a reason. Unclear or unsafe: call the engineer.',
      'Never re-measure or alter data to make a lot pass. It hides a real problem.',
      'A handoff gives the lot, step, tool, numbers, action taken, who was told and what comes next.',
    ],
    words: [
      { term: 'lot', means: 'a group of wafers, up to 25, that travel and are tracked together' },
      { term: 'MES', means: 'manufacturing execution system: the fab software that tracks every lot and step' },
      { term: 'traveler', means: 'a lot’s list of steps, with tools, recipes, specs and actions' },
      { term: 'recipe', means: 'the qualified set of tool settings for one process step' },
      { term: 'hold', means: 'a stop placed on a lot so no one moves it until it is dispositioned' },
      { term: 'disposition', means: 'the decision on a held lot: release, rework or scrap' },
    ],
    homework: {
      deed: 'Write a ten-step traveler with specs, then a handoff for a failed step',
      how: 'Using the flow from lesson 4, write a traveler for ten steps from the RCA clean to the gate etch. Make a table with columns: step number, step name, tool type, recipe name (make one up), what to measure, spec, and action if out of spec. Then pick one of your steps, invent a reading that fails its spec, and write a handoff note of three to five sentences for it, following today’s board. Save it as a document or a photo of the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'semi202-10',
    title: 'On the Job: Control Charts and Drifting Tools',
    minutes: 13,
    goals: [
      'Set up a control chart with a center line and 3-sigma limits',
      'Spot the signals that a tool is drifting before lots go out of spec',
      'Compute Cpk and say what it means for a tool',
    ],
    steps: [
      {
        say: 'Today’s case: you own an etch chamber. Every morning a test wafer, a monitor, is etched and measured. Your job is to catch drift early.',
        board: {
          title: 'SEMI 202 · Lesson 10: Control charts',
          lines: [
            'Monitor wafers and SPC',
            'Center line and control limits',
            'Signals: one point, a run, a trend',
            'Cpk: is the tool capable?',
          ],
        },
      },
      {
        say: 'SPC, statistical process control, puts those numbers on a chart. The limits come from the tool’s own past, not from the spec.',
        board: {
          title: 'The control chart',
          lines: [
            'Center line: the mean of 20 to 30 good points',
            'Limits: mean ± 3 standard deviations (3σ)',
            'Control limits come from the process',
            'Spec limits come from the design or customer',
            'In control is not the same as in spec',
          ],
        },
      },
      { say: 'Worked case. Thirty mornings of etch rate: mean 250 nm a minute, standard deviation 4. The limits are 250 ± 12, so 238 to 262.' },
      {
        solve: {
          title: 'An upper control limit',
          prompt: 'A deposition chamber’s monitor has a mean rate of 98.0 nm/min and a standard deviation of 1.5 nm/min. What is the upper control limit, in nm/min?',
          answer: 102.5,
          tolerance: 0.05,
          unit: 'nm/min',
          hints: [
            'The upper limit is the mean plus three standard deviations.',
            '3 × 1.5 = 4.5. Add it to 98.0.',
          ],
          solution: 'UCL = mean + 3σ = 98.0 + 3 × 1.5 = 98.0 + 4.5 = 102.5 nm/min. The lower limit is 93.5.',
          after: 'Right. Those limits come from the chamber’s own scatter.',
        },
      },
      { say: 'The lower limit is 98.0 minus 4.5, or 93.5. Draw both as flat lines across the chart, with the center line between them.' },
      { say: 'Notice what that means. A spec of 90 to 110 would let a lot of drift hide inside it. The tighter control limits catch the change first.' },
      {
        say: 'A point outside the limits is the loud signal. The quiet ones matter just as much: a run on one side, or a steady trend.',
        board: {
          title: 'Out-of-control signals',
          lines: [
            'One point beyond 3σ',
            'A run: about 8 in a row on one side of center',
            'A trend: about 6 in a row rising or falling',
            'Each fab writes its own rules: learn them',
            'A signal means stop, look, and log it',
          ],
        },
      },
      {
        check: {
          ask: 'Seven days of etch rate: 251, 253, 254, 256, 257, 259, 260. Limits are 238 to 262. Is the chamber fine?',
          replies: [
            'Yes: every point is inside the limits',
            'No: that is a steady rising trend; find the cause before it goes out',
            'Only if the next point is out',
          ],
          right: 1,
          why: 'Six or more steady rises in a row almost never happen by chance. Something is changing, such as a worn part or a chamber coating up.',
        },
      },
      {
        lab: {
          title: 'The morning monitor',
          at: 2,
          intro: 'Come to the probe station. Jun-ho is probing this morning’s implant monitor wafer. We will put it on the chart.',
          steps: [
            {
              do: 'Probe today’s implant monitor',
              see: 'The nine-site mean is 51.2 ohms per square. The chart’s center line is 50.0, with limits at 47.0 and 53.0.',
            },
            {
              do: 'Plot it with the last week',
              ask: 'The last eight points, today’s included, are all above 50.0 but inside the limits. What is this?',
              replies: ['Normal scatter', 'A run: the process has shifted, so it needs a look', 'A point beyond 3σ'],
              right: 1,
              why: 'Eight in a row on one side happens by chance only about 1 time in 128. Something changed: the beam, the dose count, or the anneal.',
            },
            {
              do: 'Check the anneal furnace’s monitor too',
              see: 'The furnace’s chart is steady, with points on both sides of center. That points back to the implanter, and narrows the search before anyone opens a tool.',
            },
            {
              do: 'Decide the next step',
              ask: 'Lots are still in spec. What do you do?',
              replies: [
                'Log the signal and tell the implanter’s engineer today',
                'Nothing: lots still pass',
                'Change the recipe yourself to pull it back',
              ],
              right: 0,
              why: 'A run is an early warning. Log it and raise it now, while it is cheap. Recipe changes go through the engineer, never on the fly.',
            },
          ],
          record: 'In your own words: how is a control limit different from a spec limit?',
          after: 'Catching it here costs a phone call. Catching it at final test costs weeks of wafers.',
        },
      },
      { say: 'The run led you to one tool in minutes, because a second chart ruled out the furnace. Comparing charts is half of this job.' },
      { say: 'In a big fab, software watches thousands of charts at once and flags signals. People still decide what a signal means and what to do.' },
      {
        say: 'Capability asks a different question: is the tool’s spread narrow enough for the spec? That number is Cpk.',
        board: {
          title: 'Capability: Cpk',
          lines: [
            'Cpk = the smaller of (USL − mean) and (mean − LSL), ÷ 3σ',
            'Cpk 1.0: the 3σ edge just touches a spec limit',
            'Many fabs want 1.33 or more, often higher',
            'Low Cpk: center the process, or cut its spread',
            'A drifting tool loses Cpk day by day',
          ],
        },
      },
      { say: 'Worked case. Spec 240 to 270, mean 250, sigma 4. The upper gap is 20, the lower 10. The smaller is 10, and 10 ÷ 12 is 0.83. Not capable: off center.' },
      {
        solve: {
          title: 'Cpk after the fix',
          prompt: 'After maintenance, the same chamber has mean 255 nm/min and σ = 3 nm/min. The spec is still 240 to 270. What is its Cpk?',
          answer: 1.67,
          tolerance: 0.01,
          accept: ['1.667'],
          hints: [
            'Upper gap = 270 − 255. Lower gap = 255 − 240. Take the smaller.',
            'Both gaps are 15. Divide by 3σ = 9.',
          ],
          solution: 'USL − mean = 15, mean − LSL = 15. The smaller is 15. Cpk = 15 ÷ (3 × 3) = 15 ÷ 9 = 1.67.',
          after: 'From 0.83 to 1.67. Centering and a tighter spread together doubled it.',
        },
      },
      {
        check: {
          ask: 'A centered tool has a Cpk of 0.9. What would raise it?',
          replies: ['Reducing the spread, σ', 'Widening the control limits', 'Measuring fewer wafers'],
          right: 0,
          why: 'A centered tool’s Cpk is (spec width ÷ 2) ÷ 3σ. Only a smaller σ, or a wider spec, raises it. Control limits and sampling do not change the tool.',
        },
      },
      { say: 'Tell your engineer in numbers. Not “the etcher is acting weird,” but “chamber B’s etch rate rose six days straight, 251 to 260, still in spec.”' },
      {
        explain: {
          ask: 'In your own words: why act on a trend while every lot is still in spec?',
          look: ['early', 'drift', 'cause', 'out of spec', 'cheap'],
          model: 'A trend means the tool is changing. If nothing is done, it will soon push lots out of spec, and many wafers will already be in process by then. Finding the cause early is cheap: a check or a part change instead of scrapped lots.',
        },
      },
      { pause: PAUSE },
      { say: 'Charts tell you something changed. Next, the part that keeps you safe while you find out what: chemicals, gases and lockout.' },
    ],
    recap: [
      'A control chart has a center line and limits at mean ± 3σ, taken from the tool’s own data, not from the spec.',
      'Signals: a point beyond 3σ, a run of about 8 on one side, a trend of about 6 rising or falling.',
      'Cpk = the smaller gap to a spec limit ÷ 3σ. Many fabs want 1.33 or more.',
      'Report drift in numbers, early, to the tool’s engineer. Never change a recipe yourself.',
    ],
    words: [
      { term: 'SPC', means: 'statistical process control: watching a process with charts to catch changes' },
      { term: 'control chart', means: 'a time plot of a measurement with a center line and control limits' },
      { term: 'control limit', means: 'mean ± 3σ of the process’s own data, the edge of normal scatter' },
      { term: 'monitor wafer', means: 'a test wafer run regularly on a tool to check it' },
      { term: 'run', means: 'many points in a row on one side of the center line' },
      { term: 'trend', means: 'many points in a row steadily rising or falling' },
      { term: 'Cpk', means: 'a capability index: how many 3σ fit between the mean and the nearer spec limit' },
    ],
    homework: {
      deed: 'Make a control chart from 20 of your own measurements',
      how: 'Pick something safe and repeatable you can time or measure: how long your microwave takes to bring the same cup of water to steaming, or your walk to the same corner. Record 20 values over several days. In a spreadsheet, compute the mean (AVERAGE) and standard deviation (STDEV.S), and add columns for the center line and mean ± 3σ. Plot all four as a line chart. Mark any point outside the limits, any run of 8 on one side and any trend of 6. Write two sentences on what you see. Save the file.',
      link: 'https://www.itl.nist.gov/div898/handbook/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'semi202-11',
    title: 'On the Job: Chemical Safety and the SDS',
    minutes: 13,
    goals: [
      'Find the key facts on a Safety Data Sheet fast',
      'Explain why hydrofluoric acid is handled differently from other acids',
      'Follow the rules for toxic gases and for locking out a tool',
    ],
    steps: [
      {
        say: 'Today’s case: a new tech on your shift is about to change the dilute HF bath on a wet bench for the first time. You are the one they ask.',
        board: {
          title: 'SEMI 202 · Lesson 11: Chemical safety',
          lines: [
            'The Safety Data Sheet: 16 sections',
            'Hydrofluoric acid: the special case',
            'Toxic gases and alarms',
            'Lockout/tagout before you open a tool',
          ],
        },
      },
      { say: 'First stop is the Safety Data Sheet. In the U.S., OSHA’s Hazard Communication standard requires one for every hazardous chemical.' },
      { say: 'Your employer must keep each SDS where workers can reach it during every shift. In a fab it is in a database, or a binder by the bench.' },
      {
        say: 'Every SDS has the same 16 sections in the same order, under the global system called GHS. In a hurry, you do not read it all. You know where to look.',
        board: {
          title: 'The SDS: where to look',
          lines: [
            'Section 2: hazards, pictograms, signal word',
            'Section 4: first aid',
            'Section 7: handling and storage',
            'Section 8: exposure limits and PPE',
            'Section 10: what it reacts with',
          ],
        },
      },
      {
        check: {
          ask: 'The new tech asks which gloves and face protection the job needs. Which SDS section answers?',
          replies: ['Section 2', 'Section 8', 'Section 14'],
          right: 1,
          why: 'Section 8 covers exposure controls and personal protection: gloves, eye and face protection, ventilation. Section 14 is transport.',
        },
      },
      { say: 'Labels use the same pictograms. Corrosive shows liquid eating a hand and a metal bar. A skull and crossbones means acutely toxic. HF carries both.' },
      {
        say: 'HF is not like other acids. It passes through skin and pulls calcium from tissue and blood. A dilute splash may not hurt for hours, as damage goes on.',
        board: {
          title: 'Hydrofluoric acid',
          lines: [
            'Passes through skin; binds calcium in the body',
            'Dilute HF: pain can be delayed for hours',
            'First aid: flush with water, then calcium gluconate gel',
            'Always get medical care, even if it seems minor',
            'PPE per the SDS: face shield, apron, HF-rated gloves',
          ],
        },
      },
      { say: 'So before the job, know where the safety shower, the eyewash and the calcium gluconate gel are. Check the gel’s date. Never work with HF alone.' },
      {
        solve: {
          title: 'How dilute is the bath?',
          prompt: 'The bath is made by adding 1.0 kg of 49 % HF (by mass) to 49 kg of water. What is the HF concentration of the bath, in percent by mass?',
          answer: 0.98,
          tolerance: 0.01,
          unit: '%',
          hints: [
            'The HF itself is 49 % of 1.0 kg: 0.49 kg.',
            'The bath’s total mass is 1.0 + 49 = 50 kg. Divide 0.49 by 50.',
          ],
          solution: 'HF = 0.49 × 1.0 kg = 0.49 kg. Total = 50 kg. Concentration = 0.49 ÷ 50 = 0.0098 = 0.98 % by mass.',
          after: 'Under one percent, and still HF. Dilute baths are exactly where delayed pain fools people.',
        },
      },
      {
        check: {
          ask: 'Ten minutes after the bath change, the tech says one finger tingles under the glove. What now?',
          replies: [
            'Wait and see if it gets worse',
            'Treat it as HF exposure now: glove off, flush, gel, medical care, tell the supervisor',
            'Wash with soap at the end of the shift',
          ],
          right: 1,
          why: 'With HF, waiting lets damage go on. Act at once, follow the posted first aid, and get medical care. Reporting it also finds the failed glove.',
        },
      },
      {
        say: 'Fabs also use toxic and flammable gases: arsine, phosphine and silane. They sit in exhausted cabinets, with sensors that alarm well below harm.',
        board: {
          title: 'Gases and alarms',
          lines: [
            'Arsine, phosphine: highly toxic · Silane: ignites in air',
            'Gas cabinets: exhausted, monitored, auto shut-off',
            'An alarm means leave by the posted route',
            'Never silence or bypass a sensor',
            'Trained responders go in; you do not',
          ],
        },
      },
      {
        say: 'Last, opening a tool. Before maintenance, every energy is locked out: power, gas, pressure and heat. In the U.S. this is OSHA’s lockout/tagout rule.',
        board: {
          title: 'Lockout/tagout',
          lines: [
            'Shut the tool down by its procedure',
            'Isolate every energy source, not just power',
            'Your own lock and tag on each isolation point',
            'Verify zero energy before you touch anything',
            'Only the person who placed a lock removes it',
          ],
        },
      },
      { say: 'The tools themselves are built to the industry’s SEMI S2 safety guideline. You still follow each tool’s own procedure, step by step.' },
      { say: 'And this: you can always stop a job you think is unsafe. Good fabs back you for it. “I am not sure, let’s ask” is never the wrong call.' },
      {
        note: {
          prompt: 'Write the five things you would tell a new tech before their first HF bath change.',
          example: 'Read SDS sections 2, 4 and 8. Wear the face shield, apron and HF gloves. Find the shower, eyewash and gel, and check its date. Never work alone. Any tingle: flush, gel, medical care, report.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, an excursion: a test result jumps overnight, and you lead the hunt for the cause and write it up.' },
    ],
    recap: [
      'In the U.S., OSHA requires an SDS for every hazardous chemical. Its 16 sections are always in the same order.',
      'Section 2 gives the hazards, 4 first aid, 7 storage, 8 PPE and exposure limits, 10 what it reacts with.',
      'HF passes through skin and binds calcium: flush, apply calcium gluconate gel, always get medical care.',
      'Gas alarms mean leave. Lock out every energy before maintenance. Anyone may stop an unsafe job.',
    ],
    words: [
      { term: 'SDS', means: 'Safety Data Sheet: the 16-section document on a chemical’s hazards and handling' },
      { term: 'GHS', means: 'the Globally Harmonized System for classifying and labeling chemicals' },
      { term: 'PPE', means: 'personal protective equipment: gloves, face shield, apron, goggles' },
      { term: 'calcium gluconate gel', means: 'the first-aid gel for HF on skin, applied after flushing' },
      { term: 'lockout/tagout', means: 'locking and tagging every energy source off before maintenance' },
      { term: 'gas cabinet', means: 'an exhausted, monitored enclosure for a cylinder of hazardous gas' },
    ],
    homework: {
      deed: 'Read the SDS for a cleaning product at home and summarize it',
      how: 'Pick a cleaning product in your home (bleach, a drain or oven cleaner, a glass cleaner). Search its maker and name with “SDS”: makers post them free. Do not open, mix or test the product. On one page, write from the SDS: the signal word and pictograms (Section 2), first aid for eyes and skin (Section 4), storage rules (Section 7), the PPE it lists (Section 8), and what it must never be mixed with (Section 10). End with one change you will make at home, such as where you store it.',
      link: 'https://www.osha.gov/hazcom',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'semi202-12',
    title: 'On the Job: An Excursion, From Alarm to Report',
    minutes: 14,
    goals: [
      'Contain an excursion and narrow it to a tool using lot history',
      'Use a fishbone diagram and five whys to find a root cause',
      'Write a clear excursion summary for your manager',
    ],
    steps: [
      {
        say: 'Today’s case. Monday, 6 a.m. The in-line test after metal 1 shows contact resistance high on four lots. Your manager wants an answer by noon.',
        board: {
          title: 'SEMI 202 · Lesson 12: An excursion',
          lines: [
            'The alarm: a test result out of control',
            'Containment first',
            'Commonality: what do the bad lots share?',
            'Root cause, fix and the report',
          ],
        },
      },
      { say: 'The test uses contact chains: long strings of contacts built in the spaces between chips. Their resistance tells you how good the contacts are.' },
      { say: 'An excursion is a sudden shift outside normal. First job: containment. Hold the affected lots, and stop more wafers walking into the same problem.' },
      { say: 'Every hour counts. Lots keep moving through the same tools while you think, so containment comes before you know the cause.' },
      {
        say: 'Then commonality. List the bad lots and the good lots, and the tools each used at each step. What the bad lots share is your first suspect.',
        board: {
          title: 'Commonality analysis',
          lines: [
            'Bad lots and good lots, side by side',
            'Each step: which tool, chamber, recipe, time',
            'What every bad lot shares',
            'And what no good lot shares',
            'Then confirm with data, not a hunch',
          ],
        },
      },
      {
        lab: {
          title: 'Finding the shared tool',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has a contact chain from each of six lots, with each lot’s MES history beside it.',
          steps: [
            {
              do: 'Probe the contact chains',
              see: 'Lots 1, 3, 4 and 6 read about 40 % above normal. Lots 2 and 5 are normal.',
            },
            {
              do: 'Compare the contact etch history',
              ask: 'Bad lots 1, 3, 4 and 6 used etch chamber C. Good lots 2 and 5 used chamber A. Which suspect comes first?',
              replies: ['Contact etch chamber C', 'Chamber A', 'The probe station'],
              right: 0,
              why: 'Every bad lot shares chamber C, and no good lot used it. That is a strong lead. Confirm it with the chamber’s own data.',
            },
            {
              do: 'Pull up chamber C’s control chart',
              see: 'Its etch rate shows a run of eight low points starting last Thursday, just after a scheduled part change. A slower etch could leave oxide at the bottom of the contacts.',
            },
            {
              do: 'Look at a cross-section image',
              see: 'In an electron microscope image, a thin layer of leftover oxide sits under the tungsten in some contacts. That would block current and raise resistance. The story holds.',
            },
          ],
          record: 'In your own words: why look at the good lots as well as the bad ones?',
          after: 'Data first, then the tool. That order keeps you from blaming the wrong chamber and losing a day.',
        },
      },
      {
        solve: {
          title: 'Oxide left behind',
          prompt: 'The contact etch time was set for chamber C’s normal rate of 300 nm/min: 2.2 min, to clear 600 nm of oxide with 10 % overetch. The rate has fallen to 270 nm/min. How many nm of oxide are left where the film is a full 600 nm?',
          answer: 6,
          unit: 'nm',
          hints: [
            'At the new rate, the chamber removes 270 × 2.2 nm in the set time.',
            '270 × 2.2 = 594 nm. Subtract from 600.',
          ],
          solution: 'Removed = 270 nm/min × 2.2 min = 594 nm. Left = 600 − 594 = 6 nm of oxide at the bottom of a contact.',
          after: 'Six nanometers sounds tiny. But it is an insulator, sitting exactly where current must cross.',
        },
      },
      {
        say: 'Chamber C is where. Now why. Two simple tools: a fishbone diagram to list possible causes, and five whys to dig down to the root.',
        board: {
          title: 'Root cause tools',
          lines: [
            'Fishbone: machine, method, material, measure, people',
            'Five whys: ask why until you reach a fixable cause',
            'Why low etch rate? A new part was installed',
            'Why not caught? No test etch after the change',
            'Root: the part-change checklist lacked a test etch',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a root cause, not a symptom?',
          replies: [
            'Contact resistance is high',
            'The part-change checklist did not require a test etch before release',
            'Four lots are on hold',
          ],
          right: 1,
          why: 'High resistance and held lots are what you see. The missing step in the checklist is what let it happen, and fixing it stops it happening again.',
        },
      },
      { say: 'Fix and prevent. Chamber C is requalified. The part-change checklist gains a test etch. Then the held lots are dispositioned one by one, with data.' },
      { say: 'Some held lots may still pass if their contacts test inside spec. Others are scrapped. Each call is made by the engineer, with data, and signed.' },
      {
        say: 'Last, you tell it. Managers want the answer first. Use a short, fixed shape so nothing is left out.',
        board: {
          title: 'The excursion summary',
          lines: [
            'What happened, and the impact (lots, wafers)',
            'Containment: what is on hold',
            'Root cause, with the evidence',
            'Fix and prevention, with owners and dates',
            'Status of held lots, and the next update',
          ],
        },
      },
      {
        code: {
          title: 'Your excursion summary',
          kind: 'write',
          prompt: 'Write a short email to your manager about this excursion, in the order on the board. Name chamber C, the four lots on hold, and the root cause.',
          starter: '',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Names chamber C', uses: 'chamber C\\b', flags: 'i' },
            { name: 'Says four lots are on hold', uses: '(four|4) lots', flags: 'i' },
            { name: 'Mentions the hold', uses: 'hold', flags: 'i' },
            { name: 'States the root cause', uses: 'root cause', flags: 'i' },
            { name: 'Names the fix to the checklist', uses: 'checklist', flags: 'i' },
          ],
          hints: [
            'Open with one line: what happened and how many lots and wafers it touched.',
            'Then containment (the hold), the root cause with its evidence, the fix with an owner and date, and when you will update next.',
          ],
          solution: 'Subject: Contact resistance excursion, chamber C\n\nFour lots (100 wafers) showed contact resistance about 40 % high at the metal 1 test. All four lots are on hold, and chamber C is down for contact etch.\n\nRoot cause: after Thursday’s part change, chamber C’s etch rate fell from 300 to 270 nm/min, leaving about 6 nm of oxide in the contacts. Evidence: all bad lots used chamber C, no good lot did, its control chart shows the drop, and cross-sections show the oxide.\n\nFix: requalify chamber C today (owner: Ravi). Add a test etch to the part-change checklist by Friday (owner: me). The engineer will disposition the held lots by Wednesday. Next update at 4 p.m.',
          review: 'Answer first, then containment, root cause with evidence, fix with owners and dates, and the next update. Facts, not blame.',
          after: 'Clear, short, and nothing left out. That email earns trust.',
        },
      },
      { say: 'Write facts, not blame. The tech who changed the part followed the checklist they were given. The checklist was the gap, and that is what you fix.' },
      {
        check: {
          ask: 'Your manager asks who caused it. What is the best answer?',
          replies: [
            'Name the technician who changed the part',
            'A gap in the part-change process, now being closed with a test etch',
            'Say it is still unknown, to be safe',
          ],
          right: 1,
          why: 'The person followed the process. The process had a hole. Fixing the process prevents a repeat; blaming a person teaches people to hide problems.',
        },
      },
      { say: 'A blameless review gets people to report problems early. A blaming one teaches them to hide problems, and hidden problems cost the most.' },
      {
        explain: {
          ask: 'In your own words: why contain the excursion first, before you know its cause?',
          look: ['hold', 'more wafers', 'tools', 'spread', 'time'],
          model: 'While you look for the cause, wafers keep moving through the same tools. Holding the affected lots and stopping the suspect tool keeps more wafers from being ruined. Finding the cause can take hours or days; containment takes minutes.',
        },
      },
      { pause: PAUSE },
      { say: 'That is unit three: the lot, the chart, safety and the excursion. Next unit you run a real lithography project of your own, at home.' },
    ],
    recap: [
      'Contain first: hold the affected lots and stop the suspect tool, then hunt for the cause.',
      'Commonality: find what every bad lot shares and no good lot does, then confirm it with the tool’s data.',
      'A fishbone lists possible causes; five whys digs to a fixable root, often a gap in a process.',
      'The summary: what happened, containment, root cause with evidence, fix with owners and dates, next update.',
    ],
    words: [
      { term: 'excursion', means: 'a sudden shift of a process or test result outside its normal range' },
      { term: 'containment', means: 'holding lots and stopping tools so a problem stops spreading' },
      { term: 'commonality analysis', means: 'comparing bad and good lots to find the tool or step the bad ones share' },
      { term: 'root cause', means: 'the underlying, fixable reason a problem happened' },
      { term: 'fishbone diagram', means: 'a chart of possible causes grouped by type, also called an Ishikawa diagram' },
      { term: 'five whys', means: 'asking why again and again until you reach a cause you can fix' },
      { term: 'contact chain', means: 'a long string of contacts built as a test structure to measure contact resistance' },
    ],
    homework: {
      deed: 'Run a five-whys on a real problem of yours and write the summary',
      how: 'Pick a real, recurring problem in your own life: late twice last week, a phone that dies by 3 p.m., a houseplant that keeps wilting. 1) Write what happened and its impact in two lines. 2) Draw a fishbone with at least two possible causes on four bones. 3) Ask why five times down the likeliest bone. 4) Write a summary in the board’s five parts: what happened, containment, root cause with evidence, fix with a date, and when you will check again. Keep it to one page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'semi202-13',
    title: 'Project Plan: Print With Light at Home',
    minutes: 13,
    goals: [
      'Define a sun-print lithography project with a question and a prediction',
      'Design a test mask and an exposure matrix',
      'Plan the data table and the safety rules',
    ],
    steps: [
      {
        say: 'Unit four is yours. One project, four sittings, done at home and kept. You will run a real lithography experiment with sunlight and paper.',
        board: {
          title: 'SEMI 202 · Lesson 13: Plan your project',
          lines: [
            'The project: sun-print lithography',
            'Today: question, prediction, mask, matrix, safety',
            'Next: expose, then measure and improve, then show',
            'Each lesson’s homework is that step, done for real',
          ],
        },
      },
      { say: 'Sun-print paper, sold for children’s craft projects, carries a light-sensitive coating called cyanotype.' },
      { say: 'Light changes the coating so it stays put. Water then washes away the parts that light missed.' },
      { say: 'It behaves like a negative resist. Where light lands, the image stays. Where your mask blocks light, it washes out. Same loop as the fab.' },
      {
        say: 'The parts cost a few dollars. Craft stores and online shops sell sun-print paper. The rest you likely own.',
        board: {
          title: 'Parts',
          lines: [
            'Sun-print paper: a ready-made kit, not loose chemicals',
            'A transparency or clear sheet protector, for the mask',
            'A printer, or a fine black permanent marker',
            'Glass from a picture frame, or clear acrylic',
            'A ruler with mm marks, a phone camera, a timer',
          ],
        },
      },
      {
        say: 'Your questions: what is the smallest line you can print, and which exposure time prints lines closest to the mask’s width?',
        board: {
          title: 'Question and prediction',
          lines: [
            'Q1: the smallest line and space that print cleanly',
            'Q2: the exposure time that best matches the mask',
            'Predict both, with a reason, before you start',
            'For example: 0.5 mm lines, at the kit’s middle time',
            'Write it down and date it',
          ],
        },
      },
      { say: 'Write the prediction first. A prediction made before the data can be wrong, and finding out you were wrong is how you learn something real.' },
      {
        say: 'The mask is a line-and-space ladder: groups of lines, each group narrower than the last. Fabs print the same kind of test pattern.',
        board: {
          title: 'The test mask',
          lines: [
            'Black lines with equal clear spaces between',
            'Widths: 3, 2, 1, 0.5, 0.3 mm, finer if you can',
            'Five lines per group, each group labeled',
            'One open square and one solid black square',
            'Print it from a drawing program at exact mm sizes',
          ],
        },
      },
      {
        check: {
          ask: 'The paper acts like a negative resist. Your mask has black lines on clear plastic. What do the lines print as?',
          replies: ['Blue lines on white', 'White lines on blue', 'Nothing at all'],
          right: 1,
          why: 'Light passes through the clear spaces and turns the paper there blue. The black lines block it, so the paper under them washes white.',
        },
      },
      { say: 'Next, the exposure matrix. Like the focus-exposure matrix in lesson six, you test several settings on purpose instead of guessing one.' },
      {
        solve: {
          title: 'Planning the matrix',
          prompt: 'You will expose five strips one after another: 1 minute, then doubling each time. How many minutes of exposure does the whole matrix take, all five added up?',
          answer: 31,
          unit: 'minutes',
          hints: [
            'The times are 1, 2, 4, 8 and 16 minutes.',
            'Add them: 1 + 2 + 4 + 8 + 16.',
          ],
          solution: 'Times: 1, 2, 4, 8, 16 minutes. Total = 31 minutes, plus setup and rinsing. Plan about an hour of steady sun.',
          after: 'Doubling covers a wide range in few strips. Fabs space doses the same way when they do not yet know the answer.',
        },
      },
      { say: 'Keep everything else the same between strips: the mask, the glass, the place and the rinse. Change only the time, or you cannot tell what caused what.' },
      {
        lab: {
          title: 'A test strip in the litho bay',
          at: 1,
          intro: 'Come to the lithography bay. Mireille has sun-print paper, a mask ladder and a UV lamp. We run one strip before you plan yours.',
          steps: [
            {
              do: 'Lay the mask on the paper, glass on top',
              see: 'The glass presses the mask flat against the paper. No gap means a sharp edge, the same idea as the contact printing used in the first fabs.',
            },
            {
              do: 'Expose for two minutes under the lamp',
              see: 'The open parts of the blue paper fade paler as the light works. The parts under the black lines stay deep blue.',
            },
            {
              do: 'Rinse it in water for one minute',
              see: 'In the water the colors flip. The exposed areas turn deep blue, and the paper under the lines washes white. The mask’s pattern is now fixed.',
            },
            {
              do: 'Measure a 1 mm line with the ruler',
              ask: 'The 1 mm mask line printed 0.8 mm wide. What most likely happened?',
              replies: [
                'Light crept under the line edges, so the white lines printed narrower',
                'The paper shrank',
                'The ruler is wrong',
              ],
              right: 0,
              why: 'Light scatters a little under the mask’s edge and exposes the paper there. Longer exposures narrow the white lines more. That shift is the CD bias.',
            },
          ],
          record: 'In your own words: what will you change from strip to strip, and what will you keep the same?',
          after: 'One strip, measured. Your project is that, done carefully across a full matrix.',
        },
      },
      {
        say: 'Plan the table now, and the safety rules with it. This project is safe if you keep to a ready-made kit.',
        board: {
          title: 'Table and safety',
          lines: [
            'Columns: strip, time, sky, mask width, printed width',
            'Photograph each strip with a ruler beside it',
            'Use a kit; never mix cyanotype chemicals yourself',
            'Wash your hands after; keep paper from your mouth',
            'Never look at the sun; watch the timer instead',
          ],
        },
      },
      { say: 'No full sun? A bright window or a cloudy day works more slowly; kits usually say how much longer. Note the sky for every strip.' },
      {
        check: {
          ask: 'Why change only the exposure time between strips?',
          replies: [
            'So any change in the prints can be traced to the time',
            'Because the paper only works one way',
            'To save paper',
          ],
          right: 0,
          why: 'One variable at a time is how an experiment tells you cause and effect. Change two things and you cannot say which did it.',
        },
      },
      {
        note: {
          prompt: 'Write your project question, your prediction with a reason, and your five exposure times.',
          example: 'What is the smallest line I can print, and at what time? I predict 0.5 mm at 4 minutes, since the kit says 2 to 5. Times: 1, 2, 4, 8, 16 min.',
        },
      },
      { pause: PAUSE },
      { say: 'Your plan is your homework. Next lesson you inspect your mask and expose the strips.' },
    ],
    recap: [
      'The project: print a line-and-space mask on sun-print paper across a matrix of exposure times.',
      'Sun-print paper acts like a negative resist: black mask lines print as white lines on blue.',
      'Write the question and a dated prediction first, and change only the exposure time between strips.',
      'Use a ready-made kit, never loose chemicals, wash your hands, and never look at the sun.',
    ],
    words: [
      { term: 'sun-print paper', means: 'craft paper with a light-sensitive cyanotype coating, developed in water' },
      { term: 'cyanotype', means: 'an old photographic process where light makes an insoluble blue image' },
      { term: 'test mask', means: 'a pattern of known line widths used to find what a process can print' },
      { term: 'exposure matrix', means: 'a planned set of exposures at different settings, to find the best one' },
      { term: 'CD bias', means: 'printed width minus mask width' },
      { term: 'contact printing', means: 'exposing with the mask pressed flat against the resist or paper' },
    ],
    homework: {
      deed: 'Write your sun-print project plan and make your test mask',
      how: '1) Write your question and prediction in two sentences, and date them. 2) Make the mask: draw five groups of five black lines 3, 2, 1, 0.5 and 0.3 mm wide in a drawing program or document, with equal spaces, plus one open and one solid square. Print it on a transparency made for your printer, or draw the wide groups by hand with a ruler and a fine marker on a sheet protector. Label each group. 3) Make the data table: strip, time, sky, mask width, printed width, notes. 4) Copy the safety rules. 5) Get a sun-print paper kit (a few dollars). Keep the page for next lesson.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'semi202-14',
    title: 'Project Build: Expose and Develop',
    minutes: 13,
    goals: [
      'Inspect the mask and record its real line widths',
      'Run the exposure matrix with everything but time held fixed',
      'Log the run so that someone else could repeat it',
    ],
    steps: [
      {
        say: 'Today you run the process. Same rule as the fab: inspect before you print. A flaw in the mask prints on every strip.',
        board: {
          title: 'SEMI 202 · Lesson 14: Build: expose and develop',
          lines: [
            'Inspect the mask before you print',
            'Run five strips, one variable at a time',
            'Develop, dry, flatten, label',
            'Log everything, as a fab would',
          ],
        },
      },
      {
        say: 'Hold the mask up to a lamp and check it like a reticle. Measure every group before you use it, and write down the real widths.',
        board: {
          title: 'Inspect the mask',
          lines: [
            'Lines fully black? Add a second coat if not',
            'Measure each group’s real width with the ruler',
            'No dust, prints or scratches on the clear parts',
            'Mark which side faces the paper',
            'Write the measured widths in your table',
          ],
        },
      },
      { say: 'Printed lines often come out a little off their drawn size. Your table uses the measured width, not the drawn one. That is the mask’s real CD.' },
      {
        solve: {
          title: 'The mask’s own error',
          prompt: 'Your 0.50 mm group measures 0.56 mm on the mask. By what percent is the mask line wider than it was drawn?',
          answer: 12,
          unit: '%',
          hints: [
            'The error is 0.56 − 0.50 = 0.06 mm.',
            'Divide by the drawn 0.50 mm and multiply by 100.',
          ],
          solution: 'Error = 0.56 − 0.50 = 0.06 mm. 0.06 ÷ 0.50 = 0.12 = 12 %.',
          after: 'Twelve percent before you even expose. That is why fabs measure every reticle.',
        },
      },
      { say: 'Write both numbers down. If a printed line comes out wrong, you will want to know whether the mask or the exposure was to blame.' },
      {
        say: 'Now the run. Cut five strips from one sheet so the paper is the same. Work in dim indoor light until each strip goes under the glass.',
        board: {
          title: 'The run',
          lines: [
            'Cut 5 strips from one sheet; keep them in the bag',
            'Paper, mask, glass, in that order, flat in the sun',
            'Expose 1, 2, 4, 8, 16 minutes: one strip each',
            'Rinse each 1 minute, the same water, the same way',
            'Dry flat under a book; label time and date on back',
          ],
        },
      },
      { say: 'Run them close together, so the sun stays about the same. A cloud passing over one strip is a real variable. Write it down.' },
      {
        check: {
          ask: 'A cloud covers the sun during the 4-minute strip. What should you do?',
          replies: [
            'Note it in the log, and rerun that strip if you can',
            'Say nothing; it will average out',
            'Throw away all five strips',
          ],
          right: 0,
          why: 'An honest log records what happened. A rerun removes the doubt. The other strips are still good data.',
        },
      },
      {
        lab: {
          title: 'Reading strips like an inspector',
          at: 1,
          intro: 'Come to the lithography bay. Mireille has laid out five finished strips. Read them the way you will read yours.',
          steps: [
            {
              do: 'Look at the 1-minute strip',
              see: 'The blue is pale and blotchy, and the edges are soft. Underexposed: not enough light reached the coating.',
            },
            {
              do: 'Look at the 16-minute strip',
              see: 'Deep blue, but the 0.3 mm white lines are gone and the 0.5 mm ones are thin. Overexposed: light crept under the line edges and closed them.',
            },
            {
              do: 'Find the best strip',
              ask: 'At 4 minutes the 1 mm lines print 0.95 mm wide with crisp edges. At 8 minutes, 0.82 mm. Which is closer to the mask?',
              replies: ['4 minutes', '8 minutes'],
              right: 0,
              why: '0.95 mm is 0.05 mm under the mask. 0.82 mm is 0.18 mm under. Four minutes matches the mask far better.',
            },
            {
              do: 'Find the smallest group that prints',
              ask: 'On the 4-minute strip the 0.3 mm group blurs together, but the 0.5 mm group shows five clean lines. What is the resolution?',
              replies: ['0.5 mm', '0.3 mm', '1 mm'],
              right: 0,
              why: 'Resolution is the smallest group that prints as separate, clean lines. Here that is 0.5 mm.',
            },
          ],
          record: 'In your own words: what do too little and too much exposure look like on a strip?',
          after: 'Under, over and just right: the same three outcomes a litho engineer sees on every new layer.',
        },
      },
      {
        say: 'Log it the way a fab logs a lot. The test is simple: could a stranger repeat your run from your notes alone?',
        board: {
          title: 'The run log',
          lines: [
            'Date, place, sky: clear, hazy or cloudy',
            'Paper brand and pack, mask version',
            'Each strip: time, start and end clock, any problem',
            'Rinse: how long, and the water temperature',
            'A photo of each strip, numbered to match',
          ],
        },
      },
      { say: 'Photograph each strip flat and square to the camera, with a ruler in the frame. The ruler in the picture is your scale for measuring.' },
      {
        solve: {
          title: 'Measuring from a photo',
          prompt: 'In your photo, 10 mm of the ruler spans 236 pixels. A printed line is 19 pixels wide. How wide is it, in mm?',
          answer: 0.805,
          tolerance: 0.01,
          unit: 'mm',
          accept: ['0.81'],
          hints: [
            'Pixels per mm = 236 ÷ 10 = 23.6.',
            'Width = 19 ÷ 23.6.',
          ],
          solution: 'Scale = 236 ÷ 10 = 23.6 pixels per mm. Width = 19 ÷ 23.6 = 0.805 mm.',
          after: 'About 0.8 mm. Your phone just became a measuring tool.',
        },
      },
      { say: 'Measure several lines in a group and average them. One line can be thrown off by a speck of dust or an air bubble in the rinse.' },
      { say: 'Lay the strips in order on a table once they are dry. Even before you measure, your eye will see the trend from pale to deep.' },
      { say: 'Take the photos in good, even light without shadows. You will measure from them next lesson, and a blurred edge means a guessed width.' },
      {
        check: {
          ask: 'Which log entry best helps a stranger repeat your run?',
          replies: [
            '“Strip 3: 4 min, 12:10 to 12:14, clear sky, rinse 1 min”',
            '“Strip 3 looked nice”',
            '“Did the strips in the afternoon”',
          ],
          right: 0,
          why: 'It gives the setting, the time, the conditions and the develop step. The others leave a stranger guessing.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why expose every strip with the same mask, paper, glass and rinse?',
          look: ['one variable', 'time', 'compare', 'cause', 'same'],
          model: 'If only the time changes, then any difference between strips was caused by the time. If I also changed the glass or the paper, I could not tell which change made the difference, and the comparison would mean nothing.',
        },
      },
      { pause: PAUSE },
      { say: 'Run it on the next sunny day. Next lesson we measure the strips, find the errors and improve.' },
    ],
    recap: [
      'Inspect and measure the mask first. Use its measured widths, not the drawn ones.',
      'Cut all strips from one sheet, change only the time, and rinse each the same way.',
      'Underexposed strips are pale and soft; overexposed ones close up the fine white lines.',
      'Log every strip so a stranger could repeat it, and photograph each with a ruler for scale.',
    ],
    words: [
      { term: 'mask inspection', means: 'checking a mask for flaws and measuring its real line widths before use' },
      { term: 'underexposure', means: 'too little light: a pale, soft image' },
      { term: 'overexposure', means: 'too much light: fine unexposed lines close up' },
      { term: 'resolution', means: 'the smallest line and space that print as separate, clean lines' },
      { term: 'run log', means: 'a record of every setting and condition, so a run can be repeated' },
      { term: 'image scale', means: 'pixels per millimeter, found from a ruler in the photo' },
    ],
    homework: {
      deed: 'Expose and develop your five strips, and log the run',
      how: 'On a sunny day: 1) Inspect the mask and write down each group’s measured width. 2) Cut five strips from one sheet. 3) Expose them for 1, 2, 4, 8 and 16 minutes, one strip each, mask flat under glass. Never look at the sun; watch the timer. 4) Rinse each for 1 minute, dry flat, and label the back. 5) Photograph each strip with a ruler in the frame. 6) Fill in the run log. If it is cloudy, use longer times and write them down. Wash your hands when you finish.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'semi202-15',
    title: 'Project Check: Measure, Find the Error, Improve',
    minutes: 13,
    goals: [
      'Measure printed line widths and the CD bias at each exposure time',
      'Find your process window and your biggest source of error',
      'Run one improved strip and show with numbers that it got better',
    ],
    steps: [
      {
        say: 'Today is metrology: measuring what you made. A fab does it after every litho step, and the numbers decide whether a lot moves on.',
        board: {
          title: 'SEMI 202 · Lesson 15: Check and improve',
          lines: [
            'Measure the prints from your photos',
            'CD bias and the process window',
            'Find the biggest error',
            'Change one thing and rerun',
          ],
        },
      },
      {
        say: 'Find the scale from the ruler, then measure three lines in each group and average them. That average is your printed CD.',
        board: {
          title: 'Measuring a line',
          lines: [
            'Pixels per mm, from the ruler in the photo',
            'Width (mm) = line pixels ÷ pixels per mm',
            'Measure 3 lines per group and average',
            'CD bias = printed width − mask width',
            'Bias % = bias ÷ mask width × 100',
          ],
        },
      },
      { say: 'Worked case. Mask line 1.00 mm. Printed lines 0.94, 0.96 and 0.95. The average is 0.95, so the bias is −0.05 mm, or −5 %.' },
      {
        solve: {
          title: 'Bias on the 2 mm group',
          prompt: 'The 2.00 mm mask group prints lines of 1.82, 1.86 and 1.84 mm. What is the CD bias, in percent of the mask width? (A narrower print is a negative bias.)',
          answer: -8,
          unit: '%',
          accept: ['−8', '-8.0'],
          hints: [
            'The average printed width is (1.82 + 1.86 + 1.84) ÷ 3 = 1.84 mm.',
            'Bias = 1.84 − 2.00 = −0.16 mm. Divide by 2.00 and multiply by 100.',
          ],
          solution: 'Average = 1.84 mm. Bias = 1.84 − 2.00 = −0.16 mm. Bias % = −0.16 ÷ 2.00 × 100 = −8 %.',
          after: 'Minus eight percent. The white lines printed a little narrow, as light crept in.',
        },
      },
      {
        say: 'Now line up all five strips. The process window is the range of times where every group you care about prints within your tolerance.',
        board: {
          title: 'Your process window',
          lines: [
            'Pick a tolerance, such as ±10 % of the mask',
            'For each time, mark which groups pass',
            'The window: the times where all of them pass',
            'Production would run near its center',
            'A wide window means a forgiving process',
          ],
        },
      },
      {
        check: {
          ask: 'Your 1 mm lines pass at 2 and 4 minutes but fail at 1 and 8. Where should you set the time?',
          replies: ['About 3 minutes, between the passing times', '1 minute', '16 minutes'],
          right: 0,
          why: 'The center of the window leaves the most margin if the sun is a little stronger or weaker. Both edges are the risky places.',
        },
      },
      {
        say: 'Next, find your biggest error. List every source, guess its size, and attack the biggest first. Engineers call this an error budget.',
        board: {
          title: 'Where errors come from',
          lines: [
            'Gap: a curled strip or bent mask lets light creep in',
            'Sun: clouds and the time of day change the dose',
            'Mask: lines off their drawn size',
            'Measuring: blur, pixels, which edge you pick',
            'Rinse: too short leaves a tint; too rough lifts it',
          ],
        },
      },
      { say: 'The gap is often the biggest. Light spreads under a mask that is not pressed flat against the paper.' },
      { say: 'Heavier glass, or clips at the edges, is the fix. It is the same fix the first fabs used in contact printing.' },
      { say: 'Then change one thing, only one, and rerun one strip at your best time. If it lands closer to the mask, you have shown an improvement with data.' },
      {
        solve: {
          title: 'How much better?',
          prompt: 'Before the fix, your 1 mm lines had a bias of −18 %. After pressing the mask flat with heavier glass, the bias is −6 %. By what percent did you cut the size of the bias?',
          answer: 66.7,
          tolerance: 0.5,
          unit: '%',
          accept: ['67'],
          hints: [
            'The bias shrank by 18 − 6 = 12 percentage points.',
            'Divide that by the starting 18 and multiply by 100.',
          ],
          solution: 'Reduction = (18 − 6) ÷ 18 = 12 ÷ 18 = 0.667, so you cut the bias by about 66.7 %, or two thirds.',
          after: 'Two thirds of the error gone with one change. That is a result you can put on a résumé.',
        },
      },
      { say: 'That is a real improvement, and you can prove it with two photos and two numbers. Keep both strips for your report.' },
      {
        check: {
          ask: 'You changed the glass and the time together, and the print got better. What can you claim?',
          replies: [
            'That the glass fixed it',
            'That the two changes together helped, but not which one did it',
            'That time never matters',
          ],
          right: 1,
          why: 'Two changes at once tangle cause and effect. To claim the glass did it, rerun with only the glass changed.',
        },
      },
      { say: 'This is the honest heart of engineering. Report what got better, by how much, and what you are still unsure of. Never hide a bad strip; explain it.' },
      { say: 'Compare your results with your prediction from lesson 13. Were you right about the smallest line? Write why or why not. That gap is your lesson.' },
      {
        explain: {
          ask: 'In your own words: what was your biggest source of error, and how do you know?',
          look: ['gap', 'measured', 'compare', 'changed', 'strip'],
          model: 'My biggest error was the gap: the strip curled, and light crept under the mask. I know because when I pressed it flat with heavier glass and changed nothing else, the 1 mm lines went from −18 % to −6 % bias.',
        },
      },
      { pause: PAUSE },
      { say: 'Measured, explained and improved. Next lesson you finish it, show it, and learn how to talk about it in an interview.' },
    ],
    recap: [
      'Measure three lines per group from a scaled photo; CD bias = printed − mask width, often as a percent.',
      'The process window is the range of times where every group prints within tolerance. Aim for its center.',
      'An error budget lists every source; fix the biggest first, often the gap between mask and paper.',
      'Change one thing, rerun, and show the improvement with numbers. Never hide a bad result.',
    ],
    words: [
      { term: 'metrology', means: 'the science and work of measuring, in a fab and anywhere else' },
      { term: 'printed CD', means: 'the measured width of a printed line' },
      { term: 'tolerance', means: 'how far a result may be from its target and still pass' },
      { term: 'error budget', means: 'a list of every error source with its likely size' },
      { term: 'repeatability', means: 'how closely the same run gives the same result again' },
    ],
    homework: {
      deed: 'Measure your strips, find your window and run one improved strip',
      how: '1) From your photos, measure three lines in each group of each strip and average them. 2) Work out the bias and bias % for each. 3) With a ±10 % tolerance, mark which groups pass at each time; find your window and best time. 4) List your error sources and pick the biggest. 5) Change only that one thing and expose one new strip at your best time. 6) Measure it and write one line: what changed, and by how much. A spreadsheet is the easiest home for this table.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'semi202-16',
    title: 'Project Finish: Report, Résumé and What Next',
    minutes: 13,
    goals: [
      'Write a one-page report of your lithography project',
      'Describe the project in a résumé line and a one-minute interview answer',
      'Choose your next step toward work in chip manufacturing',
    ],
    steps: [
      {
        say: 'You ran a real process: a mask, an exposure matrix, metrology, a window and an improvement. Today you make it something you can show.',
        board: {
          title: 'SEMI 202 · Lesson 16: Finish and show',
          lines: [
            'The one-page report',
            'The résumé line and the interview answer',
            'The jobs, and how people get them',
            'What to learn next',
          ],
        },
      },
      {
        say: 'One page, five parts. A busy engineer should get your answer in the first two lines, and the proof in the rest.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question and prediction',
            'Method: mask, paper, matrix, how you measured',
            'Results: a table, and one chart of CD against time',
            'Errors: the biggest one, and the fix you tested',
            'Conclusion: answer the question; compare to prediction',
          ],
        },
      },
      { say: 'Put the chart at the center: printed width against exposure time, one line per group, with each mask width drawn as a flat line. The window jumps out.' },
      {
        check: {
          ask: 'Where does your answer to the project question belong in the report?',
          replies: [
            'In the first lines, then backed up below',
            'Only at the very end, as a surprise',
            'Nowhere: the data speak for themselves',
          ],
          right: 0,
          why: 'Readers decide in seconds whether to keep reading. Answer first, then prove it. Engineers write this way at work.',
        },
      },
      {
        say: 'Now the résumé line. Name the action, the method and a number. A hiring manager reads it in a few seconds.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a strong verb: designed, ran, measured',
            'Name the method: exposure matrix, CD metrology',
            'Give a number: the window, the bias, the gain',
            'One or two lines, no more',
            'Make every number true to your own data',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet for your sun-print lithography project. Start with a strong verb, name the method, and give at least one number from your own results.',
          starter: 'Did a project with sun paper.',
          tests: [
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Designed|Ran|Built|Measured|Planned|Carried|Developed|Characterized|Printed|Led)\\b' },
            { name: 'Names lithography or exposure', uses: 'litho|exposure', flags: 'i' },
            { name: 'Gives a number', uses: '\\d' },
          ],
          hints: [
            'Begin with “Designed and ran …” or “Measured …”, then name what you did: a sun-print lithography experiment, an exposure matrix.',
            'End with your result in numbers: the smallest line, the best time, or how much you cut the bias.',
          ],
          solution: 'Designed and ran a sun-print lithography experiment with a five-point exposure matrix and photo-based CD metrology, resolving 0.5 mm lines and cutting line-width bias from 18 % to 6 % by fixing the mask gap.',
          review: 'A strong opening verb, the method named plainly, and real numbers from the student’s own data. One line a manager can read in seconds.',
          after: 'That line tells a hiring manager you can plan, measure and improve a process.',
        },
      },
      { say: 'Make it true. Every number on a résumé is fair game in an interview, so use the numbers from your own report, not mine.' },
      { say: 'In an interview, tell it as a story in about a minute: the question, what you did, what went wrong, how you found it, and what the numbers showed.' },
      {
        say: 'Who hires for this? New fabs across the U.S., helped by the 2022 CHIPS and Science Act, need technicians and engineers.',
        board: {
          title: 'The jobs',
          lines: [
            'Fab technician: runs and maintains tools, often 12 h shifts',
            'Process engineer: owns a step, its SPC and its fixes',
            'Equipment engineer: keeps the tools qualified',
            'Yield and metrology engineers: find what goes wrong',
            'Many technicians start with a certificate or 2-year degree',
          ],
        },
      },
      { say: 'Technician jobs often take a community college certificate or an associate degree.' },
      { say: 'Engineering roles usually want a bachelor’s degree in engineering, physics, chemistry or materials science.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            '“Measured line widths”',
            '“Ran a 5-point exposure matrix and cut line-width bias from 18 % to 6 %”',
            '“Very interested in chips”',
          ],
          right: 1,
          why: 'It has a strong verb, a named method and a real result in numbers. The others say what you did or felt, but not what you achieved.',
        },
      },
      { say: 'What next? SEMI 303 takes the finished wafer through test and packaging.' },
      { say: 'SEMI 301 explains the transistor you built in lesson four, and why it keeps shrinking.' },
      { say: 'Outside class, fab tour videos and free online courses keep you current. And ask your local community college which semiconductor programs it runs.' },
      {
        explain: {
          ask: 'Give your one-minute interview answer about the project, typed or out loud.',
          look: ['question', 'exposure', 'measured', 'error', 'improved'],
          model: 'I wanted to know the smallest line I could print with sun-print paper. I made a test mask and ran a five-time exposure matrix, then measured the lines from photos. The 1 mm lines came out 18 % narrow. I traced it to a gap under the mask, pressed it flat, and cut the bias to 6 %. I resolved 0.5 mm lines.',
        },
      },
      { pause: PAUSE },
      { say: 'That is SEMI 202. You can gown, print, etch, implant, chart a tool and run a process of your own. Well done. Now go show someone.' },
    ],
    recap: [
      'A one-page report: question and prediction, method, results with one chart, errors, conclusion. Answer first.',
      'A résumé line: a strong verb, the method, and a true number from your own data.',
      'An interview answer is a one-minute story: question, method, what went wrong, the fix, the numbers.',
      'U.S. fabs hire technicians from certificate and two-year programs and engineers from four-year degrees.',
    ],
    words: [
      { term: 'technical report', means: 'a short document giving a question, method, results and conclusion' },
      { term: 'résumé bullet', means: 'one line on a résumé: an action, a method and a result' },
      { term: 'process technician', means: 'a fab worker who runs, monitors and maintains process tools' },
      { term: 'process engineer', means: 'an engineer who owns a fab step: its recipe, its data and its fixes' },
      { term: 'CHIPS and Science Act', means: 'a 2022 U.S. law that funds new chip plants and research' },
    ],
    homework: {
      deed: 'Finish your one-page report and résumé line, and show someone',
      how: '1) Write the one-page report in its five parts, with your table, one chart, and photos of your best and improved strips. 2) Write your résumé line and add it to your résumé under Projects. 3) Say your one-minute interview answer out loud and record it on your phone. 4) Show the report to one person (a friend, a teacher or a mentor) and ask what was unclear. Write their question down, and answer it in one added sentence.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Why do clean-room workers wear coveralls, hoods, masks and gloves?',
    replies: [
      'To protect themselves from the chemicals',
      'To stay warm in the cold air',
      'To keep skin, hair and fibers off the wafers',
      'To stop wafers from picking up static',
    ],
    right: 2,
    why: 'People are the biggest source of particles in a fab. The suit mostly protects the wafer from the person, not the other way round.',
  },
  {
    ask: 'What does “Class 100” mean for clean-room air?',
    replies: [
      'At most 100 particles of 0.5 µm or larger per cubic foot',
      'At most 10,000 particles per cubic foot',
      'No particles at all',
      'At most 1,000,000 particles per cubic foot',
    ],
    right: 0,
    why: 'The class number is the allowed count of particles of 0.5 µm or larger per cubic foot. ISO 5 is the international name for about the same air.',
  },
  {
    ask: 'Which contaminant is the second RCA bath, SC-2 (hydrochloric acid and peroxide), aimed at?',
    replies: ['Dust particles', 'Organic oils', 'The native oxide', 'Metal ions'],
    right: 3,
    why: 'SC-1 lifts particles and organics. SC-2’s acid dissolves metal ions such as iron, sodium and copper, which would otherwise upset transistors.',
  },
  {
    ask: 'A positive resist is exposed through a mask that is clear over where a contact hole will go. After development, what is at the hole?',
    replies: [
      'An island of resist stands over it',
      'The resist is gone there, so the oxide is open to etch',
      'The resist is unchanged everywhere',
      'The resist has hardened there',
    ],
    right: 1,
    why: 'Light passed through the clear window and made the positive resist soluble. The developer removes it there, leaving an opening for the etch.',
  },
  {
    ask: 'A scanner uses 193 nm light, NA = 1.35 and k₁ = 0.35. By the Rayleigh rule, about what is the smallest line?',
    replies: ['25 nm', '40 nm', '50 nm', '100 nm'],
    right: 2,
    why: 'CD = k₁ λ ÷ NA = 0.35 × 193 ÷ 1.35 = 50 nm.',
  },
  {
    ask: 'Which etch gives vertical walls under a very narrow resist line?',
    replies: [
      'A plasma etch with ions driven straight down',
      'A long soak in a wet acid',
      'Heating the wafer in air',
      'A wet isotropic etch',
    ],
    right: 0,
    why: 'Plasma etching is anisotropic: ions accelerated toward the wafer cut straight down. A wet etch undercuts the resist and eats a narrow line away.',
  },
  {
    ask: 'A thermal oxidation grows 100 nm of silicon dioxide. About how much silicon is consumed?',
    replies: ['100 nm', '44 nm', '12 nm', '200 nm'],
    right: 1,
    why: 'Oxide takes up about 2.3 times the volume of the silicon it comes from, so about 44 % of its thickness was silicon: roughly 44 nm.',
  },
  {
    ask: 'An implant’s beam current is fixed. To double the dose, what must change?',
    replies: ['Half the time', 'The same time', 'Four times the time', 'Double the time'],
    right: 3,
    why: 'Dose = I × t ÷ (q × A). With current and area fixed, dose is proportional to time, so doubling the dose takes double the time.',
  },
  {
    ask: 'Why is a high-temperature anneal done before copper wiring is built, and not after?',
    replies: [
      'Copper would diffuse into the silicon at that heat',
      'Anneals only work on bare copper',
      'The wiring improves the anneal',
      'Heat helps copper bond to oxide',
    ],
    right: 0,
    why: 'Hot steps go first because of the thermal budget. At about 1,000 °C copper moves through silicon and ruins transistors, so metals go on last.',
  },
  {
    ask: 'A flow has 400 steps, and each step goes right 99.8 % of the time. About what fraction of wafers survive them all?',
    replies: ['80 %', '63 %', '45 %', '99.8 %'],
    right: 2,
    why: '0.998⁴⁰⁰ = e^(400 × −0.002) = e^(−0.8) ≈ 0.45. Small losses at each step compound over hundreds of steps.',
  },
  {
    ask: 'By the ISO 14644-1 formula, ISO 5 allows about 3,520 particles of 0.5 µm and larger per cubic meter. About how many does ISO 6 allow at the same size?',
    replies: ['3,520', '35,200', '352,000', '352'],
    right: 1,
    why: 'Each ISO class up allows ten times more particles at the same size: 3,520 × 10 = 35,200 per cubic meter.',
  },
  {
    ask: 'In a sun-print test, 1 mm white lines print 0.95 mm wide at 4 minutes and 0.82 mm at 8 minutes. Why do longer exposures narrow them?',
    replies: [
      'The paper shrinks in the sun',
      'The mask fades with time',
      'The rinse takes longer',
      'Light creeps under the line edges and exposes more of the paper',
    ],
    right: 3,
    why: 'Some light scatters under the mask’s edges. The longer the exposure, the more of the paper beside each line turns blue, so the white lines narrow.',
  },
  {
    ask: 'A resist needs a dose of 120 mJ/cm², and the lamp gives 30 mW/cm² at the wafer. How long is the exposure?',
    replies: ['4 s', '0.25 s', '3,600 s', '90 s'],
    right: 0,
    why: 'Time = dose ÷ intensity = 120 mJ/cm² ÷ 30 mW/cm² = 4 seconds.',
  },
  {
    ask: 'Why does an etch recipe include an overetch?',
    replies: [
      'To slope the walls of the opening',
      'To harden the resist for the next step',
      'Film thickness and etch rate vary, so some spots clear later than others',
      'To heat the wafer for the next step',
    ],
    right: 2,
    why: 'The extra time clears the thickest and slowest spots. Its cost is the loss in the layer below, which good selectivity keeps small.',
  },
  {
    ask: 'An implanted layer has resistivity 0.001 Ω·cm and a junction depth of 0.1 µm. What is its sheet resistance?',
    replies: ['1 Ω/sq', '0.01 Ω/sq', '10,000 Ω/sq', '100 Ω/sq'],
    right: 3,
    why: '0.1 µm = 10⁻⁵ cm. Rs = ρ ÷ t = 0.001 ÷ 10⁻⁵ = 100 ohms per square.',
  },
  {
    ask: 'You changed the mask gap and the exposure time at once, and your print improved. What can you honestly claim?',
    replies: [
      'The two changes together helped, but not which one did it',
      'The gap fixed it',
      'The time fixed it',
      'Neither change mattered',
    ],
    right: 0,
    why: 'Changing two things at once tangles cause and effect. To claim one change did it, rerun with only that change.',
  },
  {
    ask: 'A lot’s oxide measures a nine-site mean of 103.5 nm against a spec of 100 ± 3 nm. What should the technician do?',
    replies: [
      'Re-measure other sites until one passes',
      'Move it on, since it is close',
      'Put the lot on hold with a reason, and tell the engineer',
      'Edit the recipe and rerun the lot',
    ],
    right: 2,
    why: 'Out of spec means hold. The engineer dispositions the lot with the data. Re-measuring for a pass, or editing a recipe on the fly, hides a real problem.',
  },
  {
    ask: 'Seven daily monitor points rise steadily, but all stay inside the control limits. What does this mean?',
    replies: [
      'Nothing: only a point outside the limits matters',
      'A trend: something in the tool is changing, so find the cause',
      'The spec limits must be widened',
      'The wafers must be scrapped',
    ],
    right: 1,
    why: 'Six or more steady rises in a row almost never happen by chance. Acting now, while lots are still in spec, is cheap.',
  },
  {
    ask: 'A tool’s spec is 240 to 270, its mean is 255 and its σ is 3. What is its Cpk?',
    replies: ['0.83', '1.00', '3.33', '1.67'],
    right: 3,
    why: 'Both gaps to the spec limits are 15. Cpk = 15 ÷ (3 × 3) = 1.67.',
  },
  {
    ask: 'Why is hydrofluoric acid handled differently from other acids?',
    replies: [
      'It passes through skin and binds calcium, and a dilute splash may not hurt for hours',
      'It is not corrosive at all',
      'It is only dangerous as a gas',
      'It is harmless once diluted below 1 %',
    ],
    right: 0,
    why: 'HF penetrates skin and pulls calcium from the body, and dilute burns can hide for hours. Flush, apply calcium gluconate gel, and always get medical care.',
  },
];
