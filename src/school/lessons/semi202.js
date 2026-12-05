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
];
