// PHYS 302 — Quantum Mechanics. Professor Davit Mkrtchyan, the Tower Room, in
// the Hall of Mathematics & Physics. Sixteen lessons in four units and the final test; the
// shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'phys302-1',
    title: 'Wave functions and the Schrödinger equation',
    minutes: 14,
    goals: [
      'Say what a wave function is and use |ψ|² as a probability density',
      'Normalize a wave function',
      'Write the Schrödinger equation and the plane wave that solves it',
    ],
    steps: [
      {
        say: "Welcome to Quantum Mechanics. It is strange, but it works: it predicts atomic colors to many decimals and underlies chips and lasers. Real math ahead.",
        board: {
          title: 'Wave Functions and Schrödinger',
          lines: [
            'The state of a particle is a wave function ψ(x, t)',
            '|ψ|² is a probability density (Born rule)',
            'The Schrödinger equation says how ψ changes in time',
            'Free particle: a plane wave',
          ],
        },
      },
      { say: "In classical mechanics the state is a position and a velocity. In quantum mechanics it is a function ψ, spread through space, and it can be complex." },
      {
        say: 'The meaning of ψ is the one thing everyone agrees on. Its squared size is how likely you are to find the particle near a point.',
        board: {
          title: 'The Born rule',
          lines: [
            'P(a < x < b) = ∫ from a to b of |ψ(x)|² dx',
            '|ψ|² is a density: probability per unit length',
            'The particle is somewhere: ∫ |ψ|² dx = 1  (normalized)',
            'ψ itself is not measured; only |ψ|² is',
          ],
        },
      },
      { say: 'Two small rules keep ψ sensible. It must be continuous, and its slope must be continuous too wherever the potential is finite.' },
      { say: "A wave function that does not integrate to 1 is not wrong. Multiply by a constant until it does. That constant is the normalization." },
      {
        check: {
          ask: 'At point A the wave function has twice the magnitude it has at point B. How do the probability densities compare?',
          replies: ['A is twice as likely', 'A is four times as likely', 'They are equal', 'A is half as likely'],
          right: 1,
          why: 'The density is |ψ|². Doubling the magnitude multiplies the density by 2², which is 4. Probability follows the square.',
        },
      },
      {
        lab: {
          title: 'Electrons at two slits',
          at: 0,
          intro: 'Come to the demonstration table. An electron gun fires at a screen with two narrow slits, and a detector plate records where each electron lands.',
          steps: [
            {
              do: 'Fire a few electrons, one at a time',
              see: 'Each electron lands as a single dot at one place. The first few dots look scattered at random. Nothing yet looks like a wave.',
            },
            {
              do: 'Keep firing until thousands of dots have landed',
              see: 'Bands appear: bright stripes where dots pile up, dark stripes where almost none land. The spacing is Δy = λL/d for slit gap d and screen distance L.',
            },
            {
              do: 'Think about what built the stripes',
              ask: 'Electrons were fired one at a time, far apart. What made the stripes?',
              replies: ['Electrons collided with each other', 'Each electron\'s wave function passed both slits and interfered with itself', 'The slits sorted the electrons by energy'],
              right: 1,
              why: 'Single electrons cannot collide. Each wave function spreads through both slits and interferes; |ψ|² at the screen sets where dots are likely.',
            },
            {
              do: 'Cover one slit, then fire again',
              see: 'The stripes vanish, leaving a single broad smear. Open both and the stripes return, with dark places that were bright with one slit open.',
            },
          ],
          record: 'In your own words: why is it strange that opening a second slit makes some places darker?',
          after: 'Each electron is detected as a particle, but the pattern of many obeys a wave. That is quantum mechanics in one experiment.',
        },
      },
      { say: "Notice the rule. Where one electron lands is random. The chance of landing there is |ψ|². That is all the theory predicts for a single electron." },
      {
        say: 'Now the equation that moves ψ forward. It is to quantum mechanics what F = ma is to Newton.',
        board: {
          title: 'The Schrödinger equation',
          lines: [
            'iħ ∂ψ/∂t = −(ħ²/2m) ∂²ψ/∂x² + V(x) ψ',
            'ħ = h/2π = 1.055 × 10⁻³⁴ J·s',
            'Linear: add two solutions and you get a solution',
            'Know ψ at one moment, and it fixes ψ for all time',
          ],
        },
      },
      { say: 'The i in the equation matters. It makes the time evolution a rotation of phase rather than growth or decay, so total probability stays at 1.' },
      { say: "Look at the pieces. The second derivative is kinetic energy. V is potential energy. The left side is the energy view of change in time." },
      {
        say: 'When V does not depend on time, separate the variables. Time drops out of the probability, and you are left with an eigenvalue problem for ψ(x).',
        board: {
          title: 'Stationary states',
          lines: [
            'ψ(x, t) = ψ(x) e^(−iEt/ħ)',
            '−(ħ²/2m) ψ″ + V ψ = E ψ',
            '|ψ(x, t)|² = |ψ(x)|²: it does not change in time',
            'Only certain E give acceptable ψ: quantization',
          ],
        },
      },
      {
        say: 'The simplest solution is a free particle, V = 0. It is a plane wave. Its wavelength gives its momentum, which is de Broglie\'s relation.',
        board: {
          title: 'The free particle',
          lines: [
            'ψ = e^(i(kx − ωt)),  k = 2π/λ',
            'p = ħk = h/λ,   E = ħ²k²/2m = p²/2m',
            'Constants: h = 6.626 × 10⁻³⁴ J·s',
            'm = 9.109 × 10⁻³¹ kg,   1 eV = 1.602 × 10⁻¹⁹ J',
          ],
        },
      },
      {
        check: {
          ask: 'The stationary state ψ(x) e^(−iEt/ħ) has a time-dependent factor. Does the probability density change in time?',
          replies: ['Yes, it oscillates at E/ħ', 'Yes, it spreads out over time', 'No, the factor has magnitude 1 and cancels in |ψ|²', 'It depends on the potential'],
          right: 2,
          why: '|e^(−iEt/ħ)|² = 1, so the time factor only turns the phase. That is why these are called stationary states: the density stays put.',
        },
      },
      {
        solve: {
          title: 'Normalize a wave function',
          prompt: 'With x in nanometers, a particle has ψ(x) = A x for 0 < x < 1 and ψ = 0 elsewhere. Normalize it: find A so that ∫|ψ|² dx = 1.',
          answer: 1.732,
          tolerance: 0.01,
          unit: 'nm^(−3/2)',
          hints: [
            'Set the integral of A² x² from 0 to 1 equal to 1.',
            'The integral of x² from 0 to 1 is 1/3, so A²/3 = 1 and A² = 3.',
          ],
          solution: '∫ from 0 to 1 of A² x² dx = A²/3. Setting A²/3 = 1 gives A² = 3, so A = √3 = 1.732 nm^(−3/2).',
          after: 'Always normalize first. Every probability you compute afterward depends on it.',
        },
      },
      { say: 'Next time you hear that a particle is "both here and there," translate: its wave function has weight in both places, and a measurement will find one.' },
      { pause: 'Any questions? Wen says the complex numbers are the worst part. If |ψ|² still feels like magic, ask now.' },
      {
        solve: {
          title: 'Wavelength of a 10 eV electron',
          prompt: 'An electron has kinetic energy 10 eV. Use p = √(2mE) and λ = h/p, with h = 6.626 × 10⁻³⁴ J·s, m = 9.109 × 10⁻³¹ kg, 1 eV = 1.602 × 10⁻¹⁹ J. Find λ in nanometers.',
          answer: 0.388,
          tolerance: 0.003,
          unit: 'nm',
          hints: [
            'E = 10 × 1.602×10⁻¹⁹ = 1.602×10⁻¹⁸ J. Then p = √(2 × 9.109×10⁻³¹ × 1.602×10⁻¹⁸).',
            'p = 1.708 × 10⁻²⁴ kg·m/s. Divide h by it: 6.626×10⁻³⁴ / 1.708×10⁻²⁴ = 3.88×10⁻¹⁰ m.',
          ],
          solution: 'E = 1.602×10⁻¹⁸ J. p = √(2mE) = √(2 × 9.109×10⁻³¹ × 1.602×10⁻¹⁸) = 1.708×10⁻²⁴ kg·m/s. λ = h/p = 3.88×10⁻¹⁰ m = 0.388 nm, about the spacing between atoms in a crystal.',
          after: 'That is why electrons diffract off crystals, and why electron microscopes see far smaller things than light can.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is a wave function, and what is the rule that connects it to what we measure?',
          example: 'It is a complex function that describes a particle\'s state. Its squared magnitude |ψ|² is the probability density, and it must integrate to 1.',
        },
      },
      { say: "A wave function, a rule to read it, and an equation to move it. That is the whole structure. Everything this term is a case of it." },
    ],
    recap: [
      'The state of a particle is a wave function ψ. The Born rule says |ψ|² is a probability density, and ∫|ψ|² dx = 1.',
      'The Schrödinger equation iħ ∂ψ/∂t = −(ħ²/2m) ψ″ + Vψ is linear and fixes ψ for all time.',
      'A stationary state is ψ(x)e^(−iEt/ħ). Its density does not change, and it solves −(ħ²/2m)ψ″ + Vψ = Eψ.',
      'A free particle is a plane wave with p = ħk = h/λ. A 10 eV electron has λ ≈ 0.39 nm.',
    ],
    words: [
      { term: 'wave function', means: 'ψ(x, t), the complex function that describes a quantum state' },
      { term: 'probability density', means: '|ψ|², probability per unit length of finding the particle near a point' },
      { term: 'normalization', means: 'scaling ψ so that the total probability, ∫|ψ|² dx, equals 1' },
      { term: 'Schrödinger equation', means: 'the equation that tells how a wave function changes in time' },
      { term: 'stationary state', means: 'a state of definite energy, whose probability density does not change in time' },
      { term: 'de Broglie wavelength', means: 'λ = h/p, the wavelength of a particle with momentum p' },
    ],
    homework: {
      deed: 'Compute the wavelength of a baseball and an electron',
      how: 'Use λ = h/p with h = 6.626×10⁻³⁴ J·s. For a 0.145 kg baseball at 40 m/s you should get about 1×10⁻³⁴ m, far too small to see. Then compare with the 10 eV electron in class (0.39 nm). Write one sentence on why we never notice waves in baseballs.',
      link: 'https://phet.colorado.edu/en/simulations/quantum-wave-interference',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'phys302-2',
    title: 'Particle in a box and the harmonic oscillator',
    minutes: 14,
    goals: [
      'Solve the infinite square well: its states and its energies',
      'Explain why confined particles have quantized energy and zero-point energy',
      'State the harmonic oscillator\'s energies and spacing',
    ],
    steps: [
      {
        say: 'Two models solve exactly, and each shows an idea you will meet again. The box shows quantization. The oscillator shows zero-point energy.',
        board: {
          title: 'The Box and the Oscillator',
          lines: [
            'Infinite well: V = 0 inside, ∞ outside',
            'Fit waves between the walls: E is quantized',
            'Oscillator: V = ½ m ω² x²',
            'Evenly spaced levels with energy left at the bottom',
          ],
        },
      },
      { say: "Begin with a particle trapped between walls at x = 0 and x = L, free inside. The walls are infinitely high, so the wave function must be zero at both." },
      {
        say: 'Inside, the equation is −(ħ²/2m)ψ″ = Eψ, whose solutions are sines. The walls pick out the sines that fit.',
        board: {
          title: 'Particle in a box, width L',
          lines: [
            'ψₙ(x) = √(2/L) sin(nπx/L),   n = 1, 2, 3, …',
            'Eₙ = n² π² ħ² / (2 m L²) = n² h² / (8 m L²)',
            'Whole half-wavelengths fit: L = n λ/2',
            'Ground state n = 1: one hump, no nodes inside',
          ],
        },
      },
      { say: 'The walls could be anything that confines: a thin layer of semiconductor, a molecule, a wire. The box is a rough model of all of them.' },
      { say: "Quantization came from fitting, not from any added rule. Only waves that vanish at both walls survive. Same reason a guitar string has certain notes." },
      {
        lab: {
          title: 'Standing waves on a rope',
          at: 0,
          intro: 'Come to the demonstration table. A rope is tied to the wall at one end and held by me at the other. It stands in for the box.',
          steps: [
            {
              do: 'Shake the end slowly, then a little faster',
              see: 'At one particular rate the rope swings in a single big hump, ends fixed. Slightly faster or slower and you get a mess.',
            },
            {
              do: 'Double the shaking rate',
              see: 'Now the rope shows two humps with a still point in the middle, called a node. The wavelength is half what it was.',
            },
            {
              do: 'Triple the rate',
              ask: 'How many nodes are there between the two fixed ends?',
              replies: ['1', '2', '3'],
              right: 1,
              why: 'The third pattern has three humps, which have two still points between them: nodes = n − 1. The same count holds for the box: ψ₃ has two nodes.',
            },
          ],
          record: 'In your own words: why does only a special set of shaking rates give a clean pattern?',
          after: 'Only whole numbers of half-waves fit between the fixed ends. The box does the same with ψ.',
        },
      },
      {
        say: 'Look at the energies. They grow as n². The lowest is not zero. A confined particle cannot be at rest, and the narrower the box, the higher E₁.',
        board: {
          title: 'Reading the energies',
          lines: [
            'E₁ : E₂ : E₃ : E₄ = 1 : 4 : 9 : 16',
            'E₁ ≠ 0: zero-point energy',
            'Narrower box: E₁ ∝ 1/L² goes up',
            'Jump n → m: photon energy = |Eₘ − Eₙ|',
          ],
        },
      },
      {
        check: {
          ask: 'A particle in a box has ground-state energy E₁ = 2 eV. What is the energy of its n = 3 state?',
          replies: ['6 eV', '8 eV', '18 eV', '4.5 eV'],
          right: 2,
          why: 'Eₙ = n² E₁, so E₃ = 9 × 2 eV = 18 eV. A common slip is to multiply by n instead of n².',
        },
      },
      {
        solve: {
          title: 'An electron in a 1 nm box',
          prompt: 'An electron is confined to a box 1.0 nm wide. Find its ground-state energy E₁ = h²/(8 m L²) in eV. Use h = 6.626 × 10⁻³⁴ J·s, m = 9.109 × 10⁻³¹ kg, 1 eV = 1.602 × 10⁻¹⁹ J.',
          answer: 0.376,
          tolerance: 0.003,
          unit: 'eV',
          hints: [
            'h² = 4.390 × 10⁻⁶⁷. The denominator is 8 × 9.109×10⁻³¹ × (10⁻⁹)².',
            'E₁ = 4.390×10⁻⁶⁷ / 7.287×10⁻⁴⁸ = 6.02×10⁻²⁰ J. Divide by 1.602×10⁻¹⁹ J per eV.',
          ],
          solution: 'E₁ = h²/(8mL²) = (6.626×10⁻³⁴)² / (8 × 9.109×10⁻³¹ × 10⁻¹⁸) = 6.02×10⁻²⁰ J = 0.376 eV. A handy form: E₁ = 0.376 eV·nm² / L².',
          after: 'About a third of an electron-volt. Atomic energies are of that order, which is why the box is a useful first model.',
        },
      },
      {
        solve: {
          title: 'A photon from n = 2 to n = 1',
          prompt: 'The electron above falls from n = 2 to n = 1. Its energy levels are Eₙ = 0.376 n² eV. What wavelength of light, in nanometers, does it emit? Use λ = 1240 eV·nm / E.',
          answer: 1099,
          tolerance: 6,
          unit: 'nm',
          hints: [
            'E₂ − E₁ = (4 − 1) × 0.376 = 3 × 0.376 eV.',
            'That is 1.128 eV. Then λ = 1240 / 1.128.',
          ],
          solution: 'E₂ − E₁ = 3 × 0.376 = 1.128 eV. λ = 1240 eV·nm / 1.128 eV = 1099 nm, in the infrared. Quantum dots work this way; making the box smaller moves the color toward blue.',
          after: 'Near infrared, about 1100 nm. A smaller box would raise every level and shift the light toward visible colors.',
        },
      },
      { say: 'Notice that the photon emitted in a jump is set by the difference of two levels. That is why atoms and quantum dots glow in sharp colors.' },
      { pause: 'Any questions so far? The idea to hold is that confinement forces quantization and a minimum energy. Ask now if it feels like a trick.' },
      {
        say: 'The probability changes with n too. In the ground state the particle prefers the middle. In n = 2 a node sits in the center, where it is never found.',
        board: {
          title: 'Where is the particle?',
          lines: [
            'Probability density: |ψₙ|² = (2/L) sin²(nπx/L)',
            'n = 1: peak at L/2; chance in left third = 0.196',
            'n = 2: zero at L/2, peaks at L/4 and 3L/4',
            'Large n: smooth, like a classical particle bouncing',
          ],
        },
      },
      {
        check: {
          ask: 'A particle is in the n = 2 state of a box. What is the probability density at the exact center?',
          replies: ['Maximum', 'Half of maximum', 'It cannot be calculated', 'Zero'],
          right: 3,
          why: 'ψ₂ = √(2/L) sin(2πx/L). At x = L/2 that is sin(π) = 0, so the density is zero. The particle is never found at a node, though it is found on both sides of it.',
        },
      },
      {
        say: 'Now the oscillator: a mass on a spring, or a molecular bond. Put V = ½ m ω² x² into Schrödinger and the solutions are nicely simple.',
        board: {
          title: 'The quantum harmonic oscillator',
          lines: [
            'V = ½ m ω² x²,   ω = √(k/m) as in PHYS 301',
            'Eₙ = ħω (n + ½),   n = 0, 1, 2, …',
            'Levels are evenly spaced by ħω',
            'Ground state: ψ₀ ∝ e^(−mωx²/2ħ),  E₀ = ħω/2',
          ],
        },
      },
      { say: 'The oscillator is the model for any small wiggle around a stable point. Near the bottom of almost any well, the potential looks like a parabola.' },
      { say: "Zero-point energy ħω/2 is real. A molecule's bonds still vibrate at absolute zero. Zero-point motion even keeps helium liquid at ordinary pressure." },
      {
        check: {
          ask: 'An oscillator has ħω = 0.10 eV. What are the energies of the two lowest states?',
          replies: ['0 and 0.10 eV', '0.05 and 0.15 eV', '0.10 and 0.20 eV', '0.05 and 0.10 eV'],
          right: 1,
          why: 'Eₙ = ħω(n + ½), so E₀ = 0.05 eV and E₁ = 0.15 eV. Evenly spaced by 0.10 eV, and the bottom is not zero.',
        },
      },
      {
        solve: {
          title: 'Zero-point energy of a vibrating bond',
          prompt: 'A bond vibrates like a quantum oscillator with ω = 2.0 × 10¹⁴ rad/s. What is the zero-point energy E₀ = ħω/2 in eV? Use ħ = 1.055 × 10⁻³⁴ J·s and 1 eV = 1.602 × 10⁻¹⁹ J.',
          answer: 0.0659,
          tolerance: 0.001,
          unit: 'eV',
          hints: [
            'ħω = 1.055×10⁻³⁴ × 2.0×10¹⁴ = 2.11×10⁻²⁰ J.',
            'Half of that is 1.055×10⁻²⁰ J. Divide by 1.602×10⁻¹⁹ J per eV.',
          ],
          solution: 'ħω = 1.055×10⁻³⁴ × 2.0×10¹⁴ = 2.11×10⁻²⁰ J. E₀ = half of that = 1.055×10⁻²⁰ J = 0.0659 eV. The level spacing ħω is 0.132 eV, in the infrared.',
          after: 'Infrared light matches those spacings, and that is how infrared spectroscopy identifies molecules.',
        },
      },
      {
        say: 'One last strange fact. Outside the classical turning points E < V, which Newton forbids. The wave function leaks into that region anyway.',
        board: {
          title: 'Tunneling',
          lines: [
            'In a region where E < V, ψ decays exponentially',
            'It is small but not zero past the classical limit',
            'A thin enough barrier lets the particle appear beyond it',
            'This is how scanning tunneling microscopes work',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: why can a trapped quantum particle never have zero energy?',
          example: 'Confining it forces the wave function to fit inside, so the wavelength is limited and the lowest energy is above zero: the zero-point energy.',
        },
      },
      { say: 'Fit waves into a space and you get energy levels. Keep that sentence. The hydrogen atom is the same idea in three dimensions.' },
    ],
    recap: [
      'In a box of width L, ψₙ = √(2/L) sin(nπx/L) and Eₙ = n²h²/8mL²: only waves that fit between the walls survive.',
      'The ground state has energy above zero (zero-point energy), and narrower boxes raise every level as 1/L².',
      'The harmonic oscillator has Eₙ = ħω(n + ½): evenly spaced by ħω, with ħω/2 left at the bottom.',
      'Where E < V the wave function decays but does not vanish; that leak is tunneling.',
    ],
    words: [
      { term: 'infinite square well', means: 'a region with V = 0 and impenetrable walls, the particle-in-a-box model' },
      { term: 'quantization', means: 'allowing only certain discrete values, here of energy, because only certain waves fit' },
      { term: 'node', means: 'a point where ψ is zero and the particle is never found' },
      { term: 'zero-point energy', means: 'the lowest energy a confined quantum system can have, never zero' },
      { term: 'harmonic oscillator', means: 'the system with V = ½mω²x², with levels ħω(n + ½)' },
      { term: 'tunneling', means: 'finding a particle in a region it classically lacks the energy to enter' },
    ],
    homework: {
      deed: 'Tabulate and sketch box energy levels for two widths',
      how: 'Use E₁ = 0.376 eV·nm² / L², and Eₙ = n² E₁. Write down E₁ through E₄ for a 1.0 nm box and a 2.0 nm box. Sketch both ladders side by side and note that the wider box has levels packed four times closer. Check the 2.0 nm ground state, which should be 0.094 eV.',
      link: 'https://phet.colorado.edu/en/simulations/quantum-bound-states',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'phys302-3',
    title: 'Operators, measurement and uncertainty',
    minutes: 14,
    goals: [
      'Use operators and eigenvalues to say what a measurement can give',
      'Compute outcome probabilities and an expectation value from |c|²',
      'Apply the uncertainty principle ΔxΔp ≥ ħ/2',
    ],
    steps: [
      {
        say: 'Now the part where linear algebra pays off. In quantum mechanics every measurable quantity is a matrix, or its cousin, an operator.',
        board: {
          title: 'Operators and Measurement',
          lines: [
            'Each observable has an operator: x̂, p̂, Ĥ',
            'A measurement gives an eigenvalue of that operator',
            'Probabilities come from |c|²',
            'Some pairs cannot be sharp together: uncertainty',
          ],
        },
      },
      { say: "An operator acts on ψ and gives back another function. Position just multiplies by x. Momentum takes the derivative, with a factor that keeps it real." },
      {
        say: 'You know eigenvalues from linear algebra. If an operator only rescales a function, the function is an eigenfunction and the scale is the eigenvalue.',
        board: {
          title: 'The main operators',
          lines: [
            'x̂ ψ = x ψ',
            'p̂ ψ = −iħ dψ/dx',
            'Ĥ = p̂²/2m + V(x)',
            'Eigen equation: Â φ = a φ',
            'Ĥ φ = E φ is the Schrödinger equation again',
          ],
        },
      },
      { say: 'Operators do not always commute. Apply x̂ then p̂ and you get a different result from p̂ then x̂. That fact will be the heart of uncertainty.' },
      { say: "Try one. Apply p̂ to e^(ikx). The derivative brings down ik, and −iħ times ik is ħk. So e^(ikx) has definite momentum ħk, matching de Broglie." },
      {
        check: {
          ask: 'Apply p̂ = −iħ d/dx to sin(kx). Is sin(kx) an eigenfunction of p̂?',
          replies: ['Yes, with eigenvalue ħk', 'Yes, with eigenvalue −ħk', 'No, because the result is a cosine, not a multiple of sin(kx)', 'No, because p̂ only acts on plane waves'],
          right: 2,
          why: 'p̂ sin(kx) = −iħk cos(kx), which is not a constant times sin(kx). A sine is half e^(ikx) and half e^(−ikx), a mix of two momenta, +ħk and −ħk.',
        },
      },
      {
        say: 'Any state can be written as a mix of eigenstates. The weights c, the amplitudes, decide how likely each possible outcome is.',
        board: {
          title: 'Measurement rules',
          lines: [
            'ψ = c₁φ₁ + c₂φ₂ + …   (φₙ eigenstates of Â)',
            'Outcome is always one of the eigenvalues aₙ',
            'P(aₙ) = |cₙ|²,   and Σ|cₙ|² = 1',
            'Expectation value: ⟨A⟩ = Σ |cₙ|² aₙ',
            'After the measurement, the state is φₙ (collapse)',
          ],
        },
      },
      { say: 'Think of it as linear algebra. Eigenstates are perpendicular axes, ψ is a vector, and the amplitudes c are its components along those axes.' },
      {
        lab: {
          title: 'A measurement by dice',
          at: 2,
          intro: 'Come to the dice table. A state gives outcome A with probability one third and outcome B with probability two thirds. A die will stand in for nature.',
          steps: [
            {
              do: 'Roll once: 1 or 2 means A, 3 to 6 means B',
              see: 'You get a single outcome, A or B. Nothing you knew beforehand could have told you which. Only the probabilities are fixed.',
            },
            {
              do: 'Roll 60 times and tally',
              see: 'You get about 20 A and 40 B. The fractions sit near 1/3 and 2/3, though not exactly. More rolls bring the fractions closer to the probabilities.',
            },
            {
              do: 'Give A the value 1 and B the value 4, and average your rolls',
              ask: 'The average of many rolls approaches the expectation value (1/3)(1) + (2/3)(4). What is it?',
              replies: ['2.5', '3', '4'],
              right: 1,
              why: '(1/3)(1) + (2/3)(4) = 1/3 + 8/3 = 3. It is a weighted average, not the midpoint, because B is twice as likely as A.',
            },
            {
              do: 'Look at the result of every single roll',
              ask: 'Does any single roll give the expectation value 3?',
              replies: ['Yes, now and then', 'No, only 1 or 4'],
              right: 1,
              why: 'Every single outcome is 1 or 4. The expectation value is the long-run average, and it need not be an allowed outcome.',
            },
          ],
          record: 'In your own words: what is the difference between a possible outcome and the expectation value?',
          after: 'A quantum measurement behaves the same way. Probabilities come from the state, and outcomes from the eigenvalues.',
        },
      },
      { say: "One more rule. After you measure and get an eigenvalue, the state is that eigenstate. Measure again at once and you get the same answer: collapse." },
      {
        solve: {
          title: 'Expectation value of the energy',
          prompt: 'A particle in a box is in the state ψ = (1/√5) φ₁ + (2/√5) φ₂, where φₙ has energy Eₙ = n² E₁. What is ⟨E⟩, in units of E₁?',
          answer: 3.4,
          tolerance: 0.02,
          unit: 'E₁',
          hints: [
            'P(E₁) = |1/√5|² = 1/5 and P(E₂) = |2/√5|² = 4/5. Check they sum to 1.',
            'E₂ = 4E₁. So ⟨E⟩ = (1/5)(1) + (4/5)(4) in units of E₁.',
          ],
          solution: 'P₁ = (1/√5)² = 1/5. P₂ = (2/√5)² = 4/5. E₂ = 4E₁. ⟨E⟩ = (1/5)E₁ + (4/5)(4E₁) = (1 + 16)/5 E₁ = 3.4 E₁. A measurement gives E₁ or 4E₁, never 3.4E₁.',
          after: 'The average is 3.4, but you will never read 3.4. You will read E₁ one time in five, and 4E₁ the rest.',
        },
      },
      { pause: 'Any questions? This is the point where people ask whether measuring really changes the state. It does, and we will keep that precise.' },
      {
        say: 'Why can some quantities not be sharp together? Because their operators do not commute. Position and momentum are the famous pair.',
        board: {
          title: 'Uncertainty',
          lines: [
            '[x̂, p̂] = x̂p̂ − p̂x̂ = iħ',
            'Δx Δp ≥ ħ/2',
            'Δ is the spread (standard deviation) over many trials',
            'Commuting operators share eigenstates: both can be sharp',
          ],
        },
      },
      { say: "This is not a clumsy instrument. It is a fact about ψ. A narrow packet needs many wavelengths added up, so sharp position forces spread in momentum." },
      {
        check: {
          ask: 'You squeeze an electron into a region half as wide as before. What happens to the minimum possible spread in its momentum?',
          replies: ['It halves', 'It stays the same', 'It doubles', 'It quadruples'],
          right: 2,
          why: 'Δp ≥ ħ/(2Δx). Halving Δx doubles the minimum Δp. Squeezing in space spreads momentum, which is the cost of confinement.',
        },
      },
      {
        solve: {
          title: 'Momentum spread in an atom-sized region',
          prompt: 'An electron is located within Δx = 0.10 nm, about an atom\'s width. Use Δp ≥ ħ/(2Δx) with ħ = 1.055 × 10⁻³⁴ J·s. Find the minimum Δp in units of 10⁻²⁵ kg·m/s.',
          answer: 5.28,
          tolerance: 0.03,
          unit: '× 10⁻²⁵ kg·m/s',
          hints: [
            'Convert 0.10 nm to meters: 1.0 × 10⁻¹⁰ m.',
            'Δp = 1.055×10⁻³⁴ / (2 × 1.0×10⁻¹⁰) = 1.055×10⁻³⁴ / 2.0×10⁻¹⁰.',
          ],
          solution: 'Δp ≥ ħ/(2Δx) = 1.055×10⁻³⁴ / (2 × 1.0×10⁻¹⁰) = 5.275×10⁻²⁵, about 5.28×10⁻²⁵ kg·m/s. Dividing by the electron mass gives a speed spread of about 5.8×10⁵ m/s.',
          after: 'Nearly six hundred kilometers a second, just from confinement. That is why atoms have energy and do not collapse.',
        },
      },
      { say: 'Here is the link to last lesson. A particle squeezed into a box has large Δp, hence large kinetic energy. That is the zero-point energy again.' },
      {
        explain: {
          ask: 'Explain in your own words why a measurement of energy gives one of a few values, and how the state tells you how likely each is.',
          look: ['eigenvalue', 'probability', 'amplitude', 'square'],
          model: 'A measurement can only give an eigenvalue of the energy operator. Writing the state as a mix of eigenstates, each probability is the squared size of its amplitude, and afterward the state is the one that was found.',
        },
      },
      { say: 'Operators, eigenvalues, probabilities, uncertainty. The next lesson uses all of them on the most important atom there is.' },
    ],
    recap: [
      'Observables are operators: x̂ multiplies by x, p̂ = −iħ d/dx, and Ĥ gives the energy. A measurement returns an eigenvalue.',
      'Write ψ = Σcₙφₙ. The probability of aₙ is |cₙ|², the expectation value is Σ|cₙ|²aₙ, and afterward the state is φₙ.',
      'The expectation value is a long-run average. It need not be an allowed outcome.',
      '[x̂, p̂] = iħ, so ΔxΔp ≥ ħ/2: squeezing position spreads momentum, in the wave function itself.',
    ],
    words: [
      { term: 'operator', means: 'a rule that turns one wave function into another, such as d/dx' },
      { term: 'eigenvalue', means: 'the number a with Âφ = aφ; the possible result of a measurement' },
      { term: 'expectation value', means: '⟨A⟩ = Σ|cₙ|²aₙ, the long-run average of many identical measurements' },
      { term: 'collapse', means: 'the change of the state into the measured eigenstate after a measurement' },
      { term: 'commutator', means: '[Â, B̂] = ÂB̂ − B̂Â; zero if both can be sharp together' },
      { term: 'uncertainty principle', means: 'ΔxΔp ≥ ħ/2, a limit on how sharp position and momentum can both be' },
    ],
    homework: {
      deed: 'Estimate the energy of an electron confined to an atom',
      how: 'Take Δx = 0.10 nm and use Δp = ħ/(2Δx) = 5.28×10⁻²⁵ kg·m/s. Estimate the kinetic energy as (Δp)² / 2m with m = 9.109×10⁻³¹ kg, then convert to eV by dividing by 1.602×10⁻¹⁹. You should get about 1 eV, the scale of atomic energies. Write one sentence on what that says.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'phys302-4',
    title: 'The hydrogen atom and spin',
    minutes: 14,
    goals: [
      'Give the hydrogen energy levels and the quantum numbers n, l, m',
      'Compute the energy and wavelength of a hydrogen spectral line',
      'Describe spin-1/2 and compute a spin measurement probability',
    ],
    steps: [
      {
        say: 'Hydrogen is the one atom we can solve exactly. And it launched the theory: its colors were a puzzle that classical physics could not explain.',
        board: {
          title: 'The Hydrogen Atom and Spin',
          lines: [
            'One electron in the pull of one proton',
            'Energy levels Eₙ = −13.6 eV / n²',
            'Quantum numbers n, l, m label the states',
            'Spin: another quantity with only two values',
          ],
        },
      },
      { say: "Put the Coulomb potential V = −e²/(4πε₀r) into the Schrödinger equation in 3D. The solutions split into a radial part and an angular part." },
      {
        say: 'The result is a set of states labeled by three whole numbers. The first gives the energy. The other two describe the shape and the tilt of the cloud.',
        board: {
          title: 'Hydrogen levels and quantum numbers',
          lines: [
            'Eₙ = −13.6 eV / n²,   n = 1, 2, 3, …',
            'l = 0, 1, …, n − 1   (s, p, d, f for 0, 1, 2, 3)',
            'm = −l, …, +l',
            'Ionization energy from the ground state: 13.6 eV',
            'Energy depends only on n',
          ],
        },
      },
      { say: 'The energy depends only on n, so different l and m share the same energy. That sharing is called degeneracy, and it breaks slightly in real atoms.' },
      { say: "Bohr found the same energies in 1913 with orbits. The numbers were right and the picture was wrong. The electron is a cloud, not a planet on a track." },
      {
        check: {
          ask: 'What is the energy of the hydrogen electron in the n = 2 level?',
          replies: ['−27.2 eV', '−6.8 eV', '−3.4 eV', '−13.6 eV'],
          right: 2,
          why: 'E₂ = −13.6 / 2² = −13.6 / 4 = −3.4 eV. Do not divide by n but by n². The energies crowd together toward zero as n grows.',
        },
      },
      {
        say: 'The ground state has a closed form. It is spherical, densest at the nucleus, and falls off exponentially with the Bohr radius a₀.',
        board: {
          title: 'The ground state',
          lines: [
            'ψ₁₀₀ = e^(−r/a₀) / √(π a₀³)',
            'Bohr radius a₀ = 0.0529 nm',
            'Likeliest distance from the proton, shell by shell: r = a₀',
            'Spherical: the same in every direction (l = 0)',
          ],
        },
      },
      {
        say: 'Light comes out when the electron drops between levels. The photon carries off the difference. The spectrum is a barcode of the atom.',
        board: {
          title: 'Spectral lines',
          lines: [
            'Photon energy = E_upper − E_lower',
            'E = 13.6 eV × (1/n_f² − 1/n_i²)',
            'Wavelength: λ = 1240 eV·nm / E',
            'Falling to n = 2: the visible Balmer series',
          ],
        },
      },
      {
        solve: {
          title: 'The red line of hydrogen',
          prompt: 'The electron falls from n = 3 to n = 2. Find the photon energy 13.6 × (1/2² − 1/3²) in eV, then its wavelength with λ = 1240 / E. What is λ in nanometers?',
          answer: 656,
          tolerance: 2,
          unit: 'nm',
          hints: [
            '1/4 − 1/9 = 5/36 = 0.1389. Multiply by 13.6 eV.',
            'E = 1.889 eV. Then λ = 1240 / 1.889.',
          ],
          solution: 'E = 13.6 × (1/4 − 1/9) = 13.6 × 5/36 = 1.889 eV. λ = 1240 / 1.889 = 656 nm, which is deep red. It is called H-alpha, and astronomers use it to image the Sun and glowing gas clouds.',
          after: 'That red light is how astronomers map hydrogen across the galaxy.',
        },
      },
      {
        check: {
          ask: 'Counting spin (two states for each orbital state), how many different electron states have n = 3?',
          replies: ['9', '18', '6', '3'],
          right: 1,
          why: 'For n = 3, l = 0, 1, 2 give 1 + 3 + 5 = 9 orbital states. Spin doubles that to 18. In general there are n² orbital states and 2n² with spin.',
        },
      },
      { pause: 'Any questions so far? The quantum numbers are bookkeeping, but the levels and the colors are real. Ask if the counting is fuzzy.' },
      {
        say: 'Now spin. The electron has a built-in angular momentum. It is not a ball turning. Measure it along any axis and you get only two answers.',
        board: {
          title: 'Spin-1/2',
          lines: [
            'Along any axis: S = +ħ/2 (up) or −ħ/2 (down)',
            'A state is two numbers: ψ = (a, b),  |a|² + |b|² = 1',
            'S_z = (ħ/2) σ_z with σ_z = diag(1, −1)',
            'Up = (1, 0),  down = (0, 1)',
            '+x state = (1, 1)/√2',
          ],
        },
      },
      {
        lab: {
          title: 'The Stern–Gerlach magnets',
          at: 0,
          intro: 'Come to the demonstration table. A beam of silver atoms flies through a magnet whose field changes with position. Each atom\'s spin is one electron\'s.',
          steps: [
            {
              do: 'Send the beam through a magnet aligned along z',
              see: 'You expected a smear, since the spins could point anywhere. Instead the beam splits into exactly two spots, up and down. Spin along z has two values.',
            },
            {
              do: 'Send the upper beam into a second z magnet',
              see: 'Every atom exits in the upper spot. Having measured up along z, you get up again; the state was collapsed into the up state.',
            },
            {
              do: 'Pass the upper beam through a magnet aligned along x instead',
              see: 'The beam splits in two, half to the right and half to the left. The z-up state is an equal mix of x-right and x-left.',
            },
            {
              do: 'Send the right-hand beam into a third magnet along z',
              ask: 'This beam was once all z-up. What does the z magnet do now?',
              replies: ['Every atom goes up again', 'Half go up and half go down', 'Every atom goes down'],
              right: 1,
              why: 'Measuring along x destroyed the z information. After a clean x result the spin is equally likely to be up or down along z.',
            },
          ],
          record: 'In your own words: why did the third magnet split the beam again, when the first beam was all z-up?',
          after: 'The atom does not carry hidden z and x values at once. Measuring one resets the other.',
        },
      },
      { say: 'The arithmetic is the Born rule on two components: P(up) = |a|² and P(down) = |b|². For the +x state that is one half each, as the magnets showed.' },
      {
        check: {
          ask: 'A spin is in the state (1, 1)/√2. You measure S_z. What is the probability of −ħ/2?',
          replies: ['0', '1/√2', '1/2', '1'],
          right: 2,
          why: 'P(down) = |1/√2|² = 1/2. Do not stop at 1/√2: that is the amplitude, and the probability is its square.',
        },
      },
      {
        solve: {
          title: 'A lopsided spin state',
          prompt: 'A spin-1/2 particle is in the state (3/5, 4/5). You measure S_z. What is the probability of finding spin up, +ħ/2?',
          answer: 0.36,
          tolerance: 0.005,
          hints: [
            'P(up) is the squared size of the first component.',
            '(3/5)² = 9/25. Check that the other probability is 16/25, so they sum to 1.',
          ],
          solution: 'P(up) = |3/5|² = 9/25 = 0.36. P(down) = |4/5|² = 16/25 = 0.64. They sum to 1, so the state was normalized. Down is the more likely outcome.',
          after: 'Thirty-six percent up, sixty-four percent down. You will see this move on every spin problem you meet.',
        },
      },
      {
        say: 'Spin has a huge consequence. No two electrons can share the same set of quantum numbers, spin included. This is the Pauli exclusion principle.',
        board: {
          title: 'Pauli exclusion and chemistry',
          lines: [
            'Two electrons cannot have identical quantum numbers',
            'Each orbital holds two electrons, spin up and spin down',
            'Shell n holds 2n² electrons: 2, 8, 18, …',
            'This is why electrons fill shells, and why chemistry exists',
          ],
        },
      },
      { say: "Without exclusion every electron would sink to the lowest orbital, and atoms would all look alike. Shell filling gives the periodic table its rows." },
      {
        note: {
          prompt: 'In your own words: what does the Stern–Gerlach experiment show about spin, and what is the Pauli exclusion principle?',
          example: 'It shows spin along an axis takes only two values, and measuring one axis scrambles another. Pauli says no two electrons can share all quantum numbers, so shells fill up.',
        },
      },
      { say: 'You have now met the full quantum story in miniature: waves, wells, operators, atoms, spin. The rest of physics and chemistry is built from it.' },
    ],
    recap: [
      'Hydrogen has Eₙ = −13.6 eV/n², with l from 0 to n − 1 and m from −l to +l; ionizing the ground state takes 13.6 eV.',
      'A photon from a drop between levels carries E = 13.6(1/n_f² − 1/n_i²) eV; n = 3 → 2 is the red line at 656 nm.',
      'Spin-1/2 has two outcomes, ±ħ/2, along any axis; a state is (a, b), and P(up) = |a|².',
      'Measuring spin along x scrambles z (Stern–Gerlach); Pauli exclusion gives 2n² electrons per shell.',
    ],
    words: [
      { term: 'quantum number', means: 'a whole number, like n, l or m, that labels a quantum state' },
      { term: 'Bohr radius', means: 'a₀ = 0.0529 nm, the most likely distance of hydrogen\'s electron from the proton in the ground state' },
      { term: 'orbital', means: 'the cloud described by a wave function ψ with given n, l and m' },
      { term: 'spin', means: 'the electron\'s intrinsic angular momentum, with measured values ±ħ/2' },
      { term: 'spinor', means: 'the two-component list (a, b) that describes a spin-1/2 state' },
      { term: 'Pauli exclusion principle', means: 'no two electrons can occupy the same quantum state' },
    ],
    homework: {
      deed: 'Calculate two more visible lines of hydrogen',
      how: 'With E = 13.6 × (1/2² − 1/n²) eV and λ = 1240/E nm, compute the lines for n = 4 and n = 5 falling to n = 2. You should get about 486 nm (blue-green) and 434 nm (violet). Then look up a photograph of hydrogen\'s spectrum and match your numbers to the lines you see.',
      link: 'https://phet.colorado.edu/en/simulations/models-of-the-hydrogen-atom',
    },
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'phys302-5',
    title: 'Practice: wells, levels and the light they give',
    minutes: 13,
    goals: [
      'Find the levels and the emitted wavelength of any electron box quickly',
      'Work backward from a wanted color to the width of the well',
      'Catch the five common slips with three quick checks',
    ],
    steps: [
      {
        say: "Unit 1 taught you the box. This unit is practice: harder cases, done until you are sure. Today, one worked example, then two on your own.",
        board: {
          title: 'Practice: Boxes and Their Light',
          lines: [
            'A worked example, start to finish',
            'Working backward: from a color to a width',
            'The slips people really make',
            'Three checks that take ten seconds each',
          ],
        },
      },
      {
        say: "Keep two shortcuts at hand. With L in nanometers and E in eV, you never need a power of ten, and that removes half the chances to slip.",
        board: {
          title: 'The working formulas (an electron)',
          lines: [
            'Eₙ = n² × 0.376 eV·nm² / L²',
            'Photon energy: ΔE = (n_i² − n_f²) × E₁',
            'Wavelength: λ = 1240 eV·nm / ΔE',
            'L in nm, E in eV, λ in nm',
          ],
        },
      },
      { say: "Worked example: an electron in a 1.5 nm well. E₁ = 0.376 ÷ 1.5² = 0.376 ÷ 2.25 = 0.167 eV. Square the width before you divide." },
      { say: "The jump from 2 to 1: ΔE = (4 − 1) × 0.167 = 0.501 eV. Then λ = 1240 ÷ 0.501 = 2470 nm, deep in the infrared." },
      { say: "Now sense-check it. The 1 nm box gave 1099 nm. A wider box has lower levels, so redder light. 2470 is redder. The answer passes." },
      {
        check: {
          ask: 'You make an electron well three times wider. What happens to the energy of the 2 → 1 photon?',
          replies: ['It is three times larger', 'It is one third as large', 'It is one ninth as large', 'It stays the same'],
          right: 2,
          why: 'Every level goes as 1/L², so every gap does too. Three times wider gives 1/9 of the photon energy, and nine times the wavelength.',
        },
      },
      {
        solve: {
          title: 'Design a well for orange light',
          prompt: 'You want an electron well whose 2 → 1 jump emits 600 nm light. Use ΔE = 1240 / λ and ΔE = 3 × 0.376 / L² (L in nm). What width L, in nanometers, do you need?',
          answer: 0.739,
          tolerance: 0.005,
          unit: 'nm',
          hints: [
            'First the photon energy: ΔE = 1240 / 600 = 2.067 eV.',
            'Then L² = 3 × 0.376 / 2.067 = 0.546 nm². Take the square root.',
          ],
          solution: 'ΔE = 1240 / 600 = 2.067 eV. Set 3 × 0.376 / L² = 2.067, so L² = 1.128 / 2.067 = 0.546 nm² and L = 0.739 nm. That is only a few atoms across.',
          after: 'Working backward is the design question. Engineers ask it far more often than the forward one.',
        },
      },
      {
        say: "Every one of these slips still gives a number, which is why they survive. Learn them by name and you will spot them in your own work.",
        board: {
          title: 'Slips people really make',
          lines: [
            'Multiplying by n instead of n²',
            'Forgetting to square L',
            'Using one level\'s energy instead of the difference',
            'Writing λ = 1240 × E instead of 1240 ÷ E',
            'Mixing joules and eV in one line',
          ],
        },
      },
      {
        say: "Here are three checks that catch nearly all of them. Run them before you trust any answer, in class or at work.",
        board: {
          title: 'Check your own work',
          lines: [
            'Units: eV·nm² ÷ nm² leaves eV. Good.',
            'Size: atom-scale wells give tenths of an eV to a few eV',
            'Trend: narrower well → higher energy → bluer light',
          ],
        },
      },
      {
        check: {
          ask: 'For a 1 nm box, a classmate reports the 2 → 1 photon at 3298 nm, using λ = 1240 / 0.376. Which slip did they make?',
          replies: ['They forgot to square L', 'They used E₁ instead of the difference E₂ − E₁', 'They multiplied instead of dividing', 'There is no slip'],
          right: 1,
          why: 'The photon carries E₂ − E₁ = 3 × 0.376 = 1.128 eV, not E₁. The right wavelength is 1240 / 1.128 = 1099 nm.',
        },
      },
      { pause: 'Any questions so far? If any slip on the list is one you have made, say so. Everyone has made at least two of them.' },
      { say: "One more on your own, and this time a real molecule. In a long dye molecule, electrons run freely along a chain, and a box is a fair first model." },
      { say: "Electrons fill the levels two at a time, by Pauli. The color comes from the jump from the highest full level to the lowest empty one." },
      {
        solve: {
          title: 'The color of a dye molecule',
          prompt: 'Model a dye\'s chain as a 1.0 nm box. Its electrons fill levels up to n = 3, so light is absorbed in the 3 → 4 jump. With Eₙ = 0.376 n² eV and λ = 1240 / ΔE, what wavelength, in nm, does it absorb?',
          answer: 471,
          tolerance: 3,
          unit: 'nm',
          hints: [
            'ΔE = (4² − 3²) × 0.376 = 7 × 0.376 eV.',
            'ΔE = 2.632 eV. Then λ = 1240 / 2.632.',
          ],
          solution: 'ΔE = (16 − 9) × 0.376 = 2.632 eV. λ = 1240 / 2.632 = 471 nm, blue light. A dye that absorbs blue looks orange-yellow to your eye.',
          after: 'Chemists still use this free-electron model as a first guess for the color of long dyes.',
        },
      },
      { say: "Blue absorbed, orange seen. Real cyanine dyes land close to this simple estimate, which is why the model is still taught." },
      { say: "Notice that each problem today ended with a check. Make it a habit. It costs seconds and saves whole afternoons." },
      {
        note: {
          prompt: 'Write the three checks you will run on every box answer from now on, each in one line.',
          example: 'Units come out in eV or nm. The size is tenths of an eV to a few eV. A narrower box gives bluer light.',
        },
      },
      { say: "That is practice: a worked case, one with help, one alone, and checks every time. Next lesson, the same with tunneling." },
    ],
    recap: [
      'With L in nm and E in eV: Eₙ = 0.376 n²/L², ΔE = (n_i² − n_f²)E₁, and λ = 1240/ΔE.',
      'Working backward from a color gives the well width: 600 nm from a 2 → 1 jump needs L ≈ 0.74 nm.',
      'Common slips: n for n², L not squared, a level for a gap, 1240 × E, and joules mixed with eV.',
      'Check units, size and trend on every answer: a narrower well always gives bluer light.',
    ],
    words: [
      { term: 'sense check', means: 'a quick test that an answer has the right units, size and trend' },
      { term: 'free-electron model', means: 'treating electrons along a molecule\'s chain as particles in a box' },
      { term: 'transition', means: 'a jump between two levels, which emits or absorbs the energy difference' },
      { term: 'design problem', means: 'working backward from a wanted result, such as a color, to the size that gives it' },
    ],
    homework: {
      deed: 'Solve three well problems and mark every check you ran',
      how: '1. On paper, find the 2 → 1 wavelength for electron wells 0.8 nm, 1.2 nm and 2.0 nm wide.\n2. Beside each answer, write the three checks (units, size, trend) and tick each one.\n3. Then find the width that gives 450 nm light (about 0.64 nm).\n4. Photograph or scan the page and keep it. About 25 minutes.',
      link: 'https://phet.colorado.edu/en/simulations/quantum-bound-states',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'phys302-6',
    title: 'Practice: tunneling through a barrier',
    minutes: 13,
    goals: [
      'Compute the decay constant κ for an electron under a barrier',
      'Estimate a transmission probability with T ≈ e^(−2κL)',
      'Say when the estimate holds and when it fails',
    ],
    steps: [
      {
        say: "Unit 1 ended with ψ leaking past a wall. Today you put numbers on the leak. Barriers decide how chips, microscopes and some nuclear decays work.",
        board: {
          title: 'Practice: Tunneling Through a Barrier',
          lines: [
            'How fast ψ dies inside a barrier',
            'The thick-barrier estimate T ≈ e^(−2κL)',
            'A light-wave version you can watch',
            'When the estimate fails',
          ],
        },
      },
      {
        say: "Inside a barrier where V is above E, the solution is not a wave but an exponential. Its rate of decay is κ.",
        board: {
          title: 'The thick-barrier rule',
          lines: [
            'Inside the barrier: ψ ∝ e^(−κx)',
            'κ = √(2m(V − E)) / ħ',
            'Electron: κ = 5.12 nm⁻¹ × √(V − E in eV)',
            'Transmission: T ≈ e^(−2κL) for a thick barrier',
          ],
        },
      },
      { say: "Why 2κ and not κ? The wave function falls by e^(−κL) across the barrier, and probability is its square. Forgetting the 2 is the most common slip." },
      {
        say: "Worked example. An electron meets a barrier 4 eV above its energy and 0.5 nm thick.",
        board: {
          title: 'Worked example',
          lines: [
            'V − E = 4 eV,  L = 0.5 nm',
            'κ = 5.12 × √4 = 10.24 nm⁻¹',
            '2κL = 2 × 10.24 × 0.5 = 10.24',
            'T ≈ e^(−10.24) = 3.6 × 10⁻⁵',
          ],
        },
      },
      { say: "About four electrons in a hundred thousand get through. That sounds tiny, but a current is billions of electrons a second, so it is a real current." },
      {
        check: {
          ask: 'Keep everything the same but double the barrier thickness. What happens to T ≈ 3.6 × 10⁻⁵?',
          replies: ['It halves', 'It is squared, to about 1.3 × 10⁻⁹', 'It falls to a quarter', 'It stays the same'],
          right: 1,
          why: 'T = e^(−2κL). Doubling L doubles the exponent, and e^(−2a) = (e^(−a))². So T is squared: far smaller than a half or a quarter.',
        },
      },
      {
        solve: {
          title: 'A thin, low barrier',
          prompt: 'An electron meets a barrier 2.0 eV above its energy and 0.30 nm thick. Use κ = 5.12 nm⁻¹ × √(V − E) and T ≈ e^(−2κL). What is T, as a percent?',
          answer: 1.3,
          tolerance: 0.03,
          unit: '%',
          hints: [
            'κ = 5.12 × √2 = 7.24 nm⁻¹.',
            '2κL = 2 × 7.24 × 0.30 = 4.35. Then T = e^(−4.35); multiply by 100 for a percent.',
          ],
          solution: 'κ = 5.12 × 1.414 = 7.24 nm⁻¹. 2κL = 2 × 7.24 × 0.30 = 4.35. T = e^(−4.35) = 0.0130, or 1.3%. Thin, low barriers leak a lot.',
          after: 'One percent. Make it a little thicker or higher and it drops fast, which is the whole character of tunneling.',
        },
      },
      { say: "Look at what changed from the worked example: a lower and thinner barrier, and T rose from a few in a hundred thousand to one in a hundred." },
      { say: "Light can do the same trick, and you can watch it at the table. Come and see." },
      {
        lab: {
          title: 'Light tunneling between two prisms',
          at: 0,
          intro: 'Come to the demonstration table. A laser hits the long face of a glass prism at a steep angle, where light is totally reflected.',
          steps: [
            {
              do: 'Shine the laser into a single prism',
              see: 'All the light reflects inside the glass and leaves by the side. Nothing comes out of the long face. Yet a weak field leaks a fraction of a wavelength into the air.',
            },
            {
              do: 'Slide a second prism close, almost touching',
              see: 'A faint beam now crosses the thin air gap and continues straight on through the second prism. The light has crossed a region where it could not travel.',
            },
            {
              do: 'Widen the gap a little at a time',
              ask: 'The gap goes from half a wavelength to a full wavelength. What happens to the crossing beam?',
              replies: ['It dims by half', 'It dims by much more than half', 'It stays as bright'],
              right: 1,
              why: 'The field in the gap decays exponentially, just like ψ in a barrier. Once the crossing fraction is small, doubling the gap squares it, so the beam dims far more than half.',
            },
          ],
          record: 'In your own words: how is the air gap like a quantum barrier?',
          after: 'This is frustrated total internal reflection. It obeys the same exponential as an electron under a barrier.',
        },
      },
      { pause: 'Any questions so far? Ask now if κ or the factor of 2 is not clear. Everything else today rests on them.' },
      {
        say: "The estimate has limits. Know them, and say them when you report a number.",
        board: {
          title: 'When the estimate fails',
          lines: [
            'Only for e^(−2κL) ≪ 1: thick or high barriers',
            'It drops a factor 16(E/V)(1 − E/V): good to a few times',
            'If E > V there is no decay: use the full solution',
            'Same κ for any particle: put in its mass',
          ],
        },
      },
      { say: "The exponent is what matters. Get it right and you are within a small factor. Get it wrong and you are off by powers of ten." },
      {
        check: {
          ask: 'A proton, 1836 times heavier than an electron, meets the same barrier. How does its κ compare?',
          replies: ['The same', 'About 1836 times larger', 'About 43 times larger', 'About 43 times smaller'],
          right: 2,
          why: 'κ ∝ √m, and √1836 ≈ 43. The exponent is 43 times bigger, so the proton almost never gets through. Tunneling is mostly a light particle\'s game.',
        },
      },
      { say: "Heavy particles still tunnel through low or very thin barriers. In the Sun's core, protons tunnel through their mutual repulsion." },
      { say: "Without that tunneling the protons could not fuse at the Sun's temperature, and the Sun would not shine." },
      {
        solve: {
          title: 'A microscope tip pulled back',
          prompt: 'In a tunneling microscope the barrier height is about the work function, 4.5 eV. The gap widens by 0.10 nm. Use κ = 5.12 × √4.5 nm⁻¹ and the factor e^(−2κ × 0.10). To what percent of its value does the current fall?',
          answer: 11.4,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'κ = 5.12 × 2.121 = 10.86 nm⁻¹.',
            '2κ × 0.10 = 2.17. e^(−2.17) = 0.114; write it as a percent.',
          ],
          solution: 'κ = 5.12 × √4.5 = 10.86 nm⁻¹. The exponent is 2 × 10.86 × 0.10 = 2.17, and e^(−2.17) = 0.114. The current falls to about 11% of what it was.',
          after: 'Less than half an atom of distance cuts the current about ninefold. That steepness is why the microscope sees single atoms.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a small change in a barrier\'s thickness changes the tunneling probability so much.',
          look: ['exponential', 'κ', 'thickness', 'square'],
          model: 'Inside the barrier ψ decays exponentially with rate κ, and the probability is its square, e^(−2κL). Thickness sits in the exponent, so a small change multiplies T by a large factor.',
        },
      },
      { say: "Next lesson we return to measurement: averages, spreads, and a test of the uncertainty principle you can run yourself." },
    ],
    recap: [
      'Under a barrier ψ ∝ e^(−κx), with κ = √(2m(V − E))/ħ; for an electron κ = 5.12 nm⁻¹ × √(V − E in eV).',
      'For a thick barrier T ≈ e^(−2κL). Doubling the thickness squares T.',
      'κ grows as √m, so heavy particles tunnel far less than electrons.',
      'The estimate needs T ≪ 1 and E < V, and is good to a small factor; the exponent decides the answer.',
    ],
    words: [
      { term: 'decay constant', means: 'κ, the rate at which ψ falls off inside a barrier' },
      { term: 'transmission probability', means: 'T, the chance that a particle gets through a barrier' },
      { term: 'work function', means: 'the energy needed to pull an electron out of a metal, a few eV' },
      { term: 'frustrated total internal reflection', means: 'light crossing a thin gap it could not travel through, the optical cousin of tunneling' },
    ],
    homework: {
      deed: 'Measure tunneling in a simulation and test e^(−2κL) against it',
      how: '1. Open the free PhET Quantum Tunneling simulation in your browser.\n2. Pick one barrier height and energy. Record T for three barrier widths in a small table.\n3. Beside each, compute e^(−2κL) by hand or in a spreadsheet.\n4. Write two sentences: does the trend match, and by what factor do the numbers differ? Save the table. About 30 minutes.',
      link: 'https://phet.colorado.edu/en/simulations/quantum-tunneling',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'phys302-7',
    title: 'Practice: averages, spreads and uncertainty',
    minutes: 14,
    goals: [
      'Compute an expectation value and a spread ΔA from probabilities',
      'Find Δx and Δp for the box ground state',
      'Use ΔxΔp ≥ ħ/2 as a check on your own calculations',
    ],
    steps: [
      {
        say: "Lesson 3 gave you the average ⟨A⟩. Today you add the spread ΔA, the number that says how much the results scatter. Then you test uncertainty yourself.",
        board: {
          title: 'Practice: Averages and Spreads',
          lines: [
            'The spread of many measurements',
            'A worked case from a box state',
            'Δx and Δp for a real wave function',
            'Uncertainty as a check on your work',
          ],
        },
      },
      {
        say: "The spread is a standard deviation, the same one you met in statistics. Square first, then average, then subtract the squared average.",
        board: {
          title: 'The spread of a measurement',
          lines: [
            '⟨A⟩ = Σ Pₙ aₙ',
            '⟨A²⟩ = Σ Pₙ aₙ²',
            'ΔA = √(⟨A²⟩ − ⟨A⟩²)',
            'ΔA = 0 only in an eigenstate of A',
          ],
        },
      },
      { say: "Worked example: the lesson 3 state, with P = 1/5 for E₁ and 4/5 for 4E₁. ⟨E⟩ = 3.4 E₁. ⟨E²⟩ = (1/5)(1) + (4/5)(16) = 13.0 E₁²." },
      { say: "So ΔE = √(13.0 − 3.4²) = √(13.0 − 11.56) = √1.44 = 1.2 E₁. If you use ⟨A⟩² where ⟨A²⟩ belongs, you get zero every time. That is the slip." },
      {
        check: {
          ask: 'A particle is in a single energy eigenstate. What is the spread ΔE of many energy measurements?',
          replies: ['Zero', 'ħ/2', 'Equal to the energy', 'It cannot be known'],
          right: 0,
          why: 'Every measurement gives the same eigenvalue, so ⟨E²⟩ = ⟨E⟩² and ΔE = 0. Spread appears only when the state is a mix.',
        },
      },
      {
        solve: {
          title: 'The energy spread of a mixed state',
          prompt: 'A box state gives E₁ with probability 1/2 and E₃ = 9E₁ with probability 1/2. Find ΔE = √(⟨E²⟩ − ⟨E⟩²), in units of E₁.',
          answer: 4,
          unit: 'E₁',
          hints: [
            '⟨E⟩ = (1/2)(1) + (1/2)(9) = 5 E₁.',
            '⟨E²⟩ = (1/2)(1) + (1/2)(81) = 41 E₁². Subtract 5² and take the root.',
          ],
          solution: '⟨E⟩ = (1 + 9)/2 = 5 E₁. ⟨E²⟩ = (1 + 81)/2 = 41 E₁². ΔE = √(41 − 25) = √16 = 4 E₁. With two equal outcomes the spread is half the gap between them.',
          after: 'Four. Notice it is half the distance between 1 and 9, which is a quick check for any two equally likely outcomes.',
        },
      },
      {
        say: "For position and momentum, the sums become integrals over |ψ|². The rule for the spread is exactly the same.",
        board: {
          title: 'The continuous version',
          lines: [
            '⟨x⟩ = ∫ x |ψ|² dx',
            '⟨x²⟩ = ∫ x² |ψ|² dx',
            '⟨p⟩ = ∫ ψ* (−iħ dψ/dx) dx',
            'Δx = √(⟨x²⟩ − ⟨x⟩²), the same rule',
          ],
        },
      },
      { say: "A common slip: averaging with ψ instead of |ψ|². With a complex ψ that gives a complex 'average', which is a red flag you can see at once." },
      { say: "Take the box ground state. Symmetry gives ⟨x⟩ = L/2 at once. The integral for ⟨x²⟩ gives L²(1/3 − 1/2π²). So Δx² = L²(1/12 − 1/2π²)." },
      { say: "And ⟨p⟩ = 0, since the particle moves left as often as right. From E₁ = ⟨p²⟩/2m, ⟨p²⟩ = (πħ/L)², so Δp = πħ/L." },
      { pause: 'Any questions so far? This is the most algebra in the unit. Ask now if any line above went too fast.' },
      {
        solve: {
          title: 'Test the uncertainty principle',
          prompt: 'For the box ground state, Δx = L√(1/12 − 1/(2π²)) and Δp = πħ/L. Compute the product ΔxΔp in units of ħ.',
          answer: 0.568,
          tolerance: 0.005,
          unit: 'ħ',
          hints: [
            '1/12 = 0.08333 and 1/(2π²) = 0.05066. The difference is 0.03267, and its root is 0.1808.',
            'The L cancels. Multiply 0.1808 by π.',
          ],
          solution: 'Δx = L√(0.08333 − 0.05066) = 0.1808 L. Δp = πħ/L. The product is 0.1808 × π ħ = 0.568 ħ, which is more than 0.5 ħ.',
          after: 'The L cancelled: every box, wide or narrow, gives the same product. The squeeze in x is exactly paid for in p.',
        },
      },
      {
        say: "0.568ħ is above 0.5ħ, so the principle holds, with a little room. Only a Gaussian reaches exactly ħ/2, as the oscillator's ground state does.",
        board: {
          title: 'Checking the principle',
          lines: [
            'Box ground state: Δx = 0.181 L,  Δp = πħ/L',
            'Δx Δp = 0.568 ħ ≥ 0.5 ħ   ✓',
            'Oscillator ground state (a Gaussian): exactly 0.5 ħ',
            'Below 0.5 ħ means an error somewhere',
          ],
        },
      },
      {
        check: {
          ask: 'A classmate computes ΔxΔp = 0.3ħ for a wave function. What should they conclude?',
          replies: ['They found a state that beats the principle', 'An integral or a normalization is wrong', 'The state must be a Gaussian', 'Nothing; any value is possible'],
          right: 1,
          why: 'No state goes below ħ/2. A product of 0.3ħ means an error, most often a wave function that was never normalized, or an average taken with ψ instead of |ψ|².',
        },
      },
      { say: "Notice the L cancelled. Squeeze the box and Δx shrinks, but Δp grows by just as much. The product never changes." },
      { say: "That is one of the best self-checks in the subject. If the product dips below ħ/2, go back and find the mistake before you go on." },
      {
        note: {
          prompt: 'Write your recipe for finding the spread ΔA, and the check you will run on any ΔxΔp you compute.',
          example: 'Find ⟨A⟩ and ⟨A²⟩ with the probabilities, then ΔA = √(⟨A²⟩ − ⟨A⟩²). If ΔxΔp comes out below ħ/2, something is wrong.',
        },
      },
      { say: "Next time, the last practice lesson: spin along any axis, and the habits that catch errors in two-state problems." },
    ],
    recap: [
      'ΔA = √(⟨A²⟩ − ⟨A⟩²): square first, then average. It is zero only in an eigenstate.',
      'Two equally likely outcomes have a spread of half the gap between them.',
      'Box ground state: Δx = 0.181 L and Δp = πħ/L, so ΔxΔp = 0.568 ħ for any width.',
      'A product below ħ/2 is a red flag for a mistake, most often a missing normalization.',
    ],
    words: [
      { term: 'standard deviation', means: 'the typical spread of results about their average, ΔA' },
      { term: 'variance', means: '(ΔA)² = ⟨A²⟩ − ⟨A⟩², the square of the spread' },
      { term: 'Gaussian', means: 'a bell-shaped wave function e^(−ax²), the only shape with ΔxΔp = ħ/2 exactly' },
      { term: 'red flag', means: 'a sign in a result, such as a complex average, that a calculation went wrong' },
    ],
    homework: {
      deed: 'Compute Δx·Δp for the box\'s first three states in a spreadsheet',
      how: '1. In a free spreadsheet, use Δx = L√(1/12 − 1/(2n²π²)) and Δp = nπħ/L with L = 1 and ħ = 1.\n2. Fill in n = 1, 2 and 3 and compute the product for each.\n3. Check n = 1 gives 0.568, and that every product is above 0.5.\n4. Write one sentence on how the product changes with n. Save the file. About 20 minutes.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'phys302-8',
    title: 'Practice: spin along any axis',
    minutes: 14,
    goals: [
      'Compute spin probabilities along x, y and z with inner products',
      'Find a spin resonance frequency from the field',
      'Check any two-state answer with normalization and range tests',
    ],
    steps: [
      {
        say: "Spin is the cleanest quantum system there is: two numbers and a few matrices. Today you measure along x and y as well as z.",
        board: {
          title: 'Practice: Spin Along Any Axis',
          lines: [
            'The basis states for x, y and z',
            'Probabilities from inner products',
            'Spin in a magnetic field: resonance',
            'Checks that catch two-state errors',
          ],
        },
      },
      {
        say: "Each axis has its own pair of states. A probability is the squared size of the overlap between the outcome state and yours.",
        board: {
          title: 'The basis states',
          lines: [
            'z: up (1, 0),  down (0, 1)',
            'x: (1, 1)/√2  and  (1, −1)/√2',
            'y: (1, i)/√2  and  (1, −i)/√2',
            'Overlap: ⟨φ|ψ⟩ = φ₁* ψ₁ + φ₂* ψ₂',
            'P(outcome φ) = |⟨φ|ψ⟩|²',
          ],
        },
      },
      { say: "The star matters. To project onto a state with i in it, take its complex conjugate first. Forgetting it is the most common error with y." },
      { say: "Worked example: ψ = (3/5, 4/5), measured along x. ⟨+x|ψ⟩ = (3/5 + 4/5)/√2 = (7/5)/√2. Square it: 49/50 = 0.98." },
      { say: "Check: P(−x) = (3/5 − 4/5)²/2 = (1/25)/2 = 1/50 = 0.02. The two sum to 1. Always do that sum; it is free and it catches most slips." },
      {
        check: {
          ask: 'ψ = (3/5, 4/5). What is the probability of +ħ/2 along y? (Use the +y state (1, i)/√2 and conjugate it.)',
          replies: ['0.98', '0.5', '0.02', '0'],
          right: 1,
          why: '⟨+y|ψ⟩ = (3/5 − i·4/5)/√2. Its squared size is (9/25 + 16/25)/2 = 1/2. A real state like this one has no lean along y.',
        },
      },
      {
        solve: {
          title: 'A spin measured along x',
          prompt: 'A spin is in the state ψ = (√3/2, 1/2). You measure it along x. Using P(+x) = |(ψ₁ + ψ₂)/√2|², what is the probability of +ħ/2?',
          answer: 0.933,
          tolerance: 0.005,
          hints: [
            'ψ₁ + ψ₂ = 0.866 + 0.5 = 1.366.',
            'Square it (1.866) and divide by 2.',
          ],
          solution: '(√3/2 + 1/2)² / 2 = (1.366)² / 2 = 1.866 / 2 = 0.933. Check: P(−x) = (0.866 − 0.5)² / 2 = 0.067, and the two sum to 1.',
          after: 'Ninety-three percent. Always finish with the sum-to-one check; it takes five seconds.',
        },
      },
      { say: "That state leaned toward up and a little toward +x, and the numbers agree with that picture. A result that fights your picture deserves a second look." },
      {
        say: "Put a spin in a magnetic field and its two states get different energies. Light at the matching frequency flips the spin: resonance.",
        board: {
          title: 'Spin in a magnetic field',
          lines: [
            'Electron splitting: ΔE = g μ_B B,  g ≈ 2.0023',
            'μ_B = 5.788 × 10⁻⁵ eV per tesla',
            'Resonance: f = ΔE / h ≈ 28.0 GHz per tesla',
            'The spin precesses about B at that rate (Larmor)',
          ],
        },
      },
      { say: "Chemists use this as electron spin resonance to study molecules with an unpaired electron. In the next unit you will see the proton version: MRI." },
      { pause: 'Any questions so far? Ask about the conjugate if it still feels like a trick. It is the one step people skip.' },
      {
        solve: {
          title: 'An electron spin resonance frequency',
          prompt: 'An electron spin resonance spectrometer runs at a field of 0.350 T. Using f = 28.0 GHz per tesla × B, what is the resonance frequency in GHz?',
          answer: 9.8,
          tolerance: 0.05,
          unit: 'GHz',
          hints: [
            'Multiply the field by the frequency per tesla.',
            '28.0 × 0.350 = ?',
          ],
          solution: 'f = 28.0 GHz/T × 0.350 T = 9.80 GHz, in the microwave range.',
          after: 'About 10 GHz. That is the X band, the most common frequency for benchtop spin resonance spectrometers.',
        },
      },
      { say: "Notice the size. Microwaves for an electron at a third of a tesla. The proton is far heavier, so its resonance is hundreds of times lower, in radio." },
      {
        say: "Now the checks, all in one place. Run them on every two-state answer before you hand it in.",
        board: {
          title: 'Checks for spin problems',
          lines: [
            'Normalize first: |a|² + |b|² = 1',
            'Amplitude is not probability: square it',
            'Conjugate the outcome state: ⟨φ| has φ*',
            'P(+) + P(−) = 1 along every axis',
            'Any P above 1 or below 0 is an error',
          ],
        },
      },
      {
        check: {
          ask: 'For ψ = (3/5, 4/5) a student reports P(+x) = 1.4. What did they forget?',
          replies: ['To conjugate', 'To divide by √2 and square', 'To normalize ψ', 'Nothing; 1.4 is right'],
          right: 1,
          why: '1.4 is just 3/5 + 4/5. The overlap is that over √2, and the probability is its square: 0.98. A probability above 1 always means a step was skipped.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would check an answer to a spin probability problem before trusting it.',
          look: ['normalize', 'square', 'sum', 'conjugate'],
          model: 'I check the state is normalized, that I squared the overlap rather than using the amplitude, that I conjugated the outcome state, and that the two probabilities add to 1.',
        },
      },
      { say: "Four practice lessons, the same pattern each time: a worked case, one with help, one alone, then checks. Keep that pattern for any new topic." },
      { say: "That ends practice. Next unit: the people who use this for a living, starting in a hospital, with the spin of the proton." },
    ],
    recap: [
      'A probability is |⟨φ|ψ⟩|², with the outcome state conjugated: P(+x) = |ψ₁ + ψ₂|²/2.',
      'ψ = (3/5, 4/5) gives 0.36 up along z, 0.98 along +x and 0.5 along +y.',
      'An electron spin in field B resonates at about 28.0 GHz per tesla: 9.8 GHz at 0.35 T.',
      'Check every answer: normalized state, squared overlap, conjugate, and P(+) + P(−) = 1.',
    ],
    words: [
      { term: 'inner product', means: '⟨φ|ψ⟩ = φ₁*ψ₁ + φ₂*ψ₂, the overlap of two states' },
      { term: 'complex conjugate', means: 'a complex number with the sign of i flipped, written with a star' },
      { term: 'electron spin resonance', means: 'flipping electron spins in a magnetic field with microwaves, to study molecules' },
      { term: 'Larmor precession', means: 'the turning of a spin\'s direction around a magnetic field at its resonance rate' },
    ],
    homework: {
      deed: 'Simulate 1,000 spin measurements in a spreadsheet and compare',
      how: '1. In a free spreadsheet, put =IF(RAND()<0.98,1,0) in 1,000 rows: each row is one x-measurement of ψ = (3/5, 4/5).\n2. Count the ones with =SUM, and compare with the expected 980.\n3. Recalculate five times and write down each count.\n4. Write one sentence on how far the counts scatter. Save the file. About 20 minutes.',
    },
  },

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'phys302-9',
    title: 'MRI: the physicist and the new 3 T scanner',
    minutes: 14,
    goals: [
      'Compute a proton resonance frequency from the field strength',
      'Explain where the MRI signal comes from and why higher fields help',
      'Apply MRI safety screening rules and answer a colleague in an email',
    ],
    steps: [
      {
        say: "From today the lessons are about work: how people paid to use quantum mechanics do it. Case one is in a hospital.",
        board: {
          title: 'On the Job: The MRI Physicist',
          lines: [
            'The case: a 3 T scanner joins a 1.5 T one',
            'Proton spins and the resonance frequency',
            'Where the signal comes from',
            'Safety: the magnet is always on',
            'The answer, in an email',
          ],
        },
      },
      { say: "A hospital is adding a 3 tesla MRI scanner beside its 1.5 tesla one. Questions are landing on the medical physicist, and today that is you." },
      { say: "MRI reads the spin of the protons in water and fat. In a field B each proton spin has two energy levels, just like the electron in lesson 8." },
      {
        say: "The proton's resonance frequency is set by the field. The number every MRI physicist knows by heart is 42.58 megahertz per tesla.",
        board: {
          title: 'Proton resonance',
          lines: [
            'f = 42.58 MHz per tesla × B   (hydrogen nucleus)',
            '1.5 T → 63.9 MHz',
            'Radio pulses at f tip the spins over',
            'The spins precess and send back a radio signal',
          ],
        },
      },
      {
        solve: {
          title: 'The frequency of the new scanner',
          prompt: 'The new scanner has a 3.0 T magnet. Using f = 42.58 MHz per tesla × B, at what frequency, in MHz, must its radio coils work?',
          answer: 127.7,
          tolerance: 0.3,
          unit: 'MHz',
          hints: [
            'Multiply 42.58 by the field in tesla.',
            '42.58 × 3.0 = ?',
          ],
          solution: 'f = 42.58 MHz/T × 3.0 T = 127.7 MHz, twice the 63.9 MHz of the 1.5 T scanner.',
          after: 'About 128 MHz, a VHF radio frequency just above the FM band. The coil is an antenna tuned to that one note.',
        },
      },
      {
        check: {
          ask: 'Can a receive coil built for the 1.5 T scanner be used on the 3 T scanner?',
          replies: ['Yes, coils work on any scanner', 'No, it is tuned to 63.9 MHz and the 3 T signal is at 127.7 MHz', 'Yes, if the patient lies still', 'No, because 3 T coils must be larger'],
          right: 1,
          why: 'A coil is a tuned antenna. The 3 T signal is at twice the frequency, so the coil must be built and certified for that scanner. Vendors label each coil for its field strength.',
        },
      },
      {
        say: "Why buy 3 T at all? The signal comes from a tiny excess of spins in the lower level. Thermal motion nearly evens the two levels out.",
        board: {
          title: 'Where the signal comes from',
          lines: [
            'Two levels split by ΔE = hf',
            'The lower level is very slightly fuller',
            'Excess fraction ≈ hf / (2kT)',
            'k = 1.381 × 10⁻²³ J/K,  body: T = 310 K',
          ],
        },
      },
      {
        solve: {
          title: 'The spin excess at 3 T',
          prompt: 'At 3.0 T, f = 127.7 MHz. The excess fraction is hf/(2kT), with h = 6.626 × 10⁻³⁴ J·s, k = 1.381 × 10⁻²³ J/K and T = 310 K. Give it in parts per million.',
          answer: 9.88,
          tolerance: 0.15,
          unit: 'ppm',
          hints: [
            'hf = 6.626×10⁻³⁴ × 1.277×10⁸ = 8.46×10⁻²⁶ J.',
            '2kT = 2 × 1.381×10⁻²³ × 310 = 8.56×10⁻²¹ J. Divide, then multiply by a million.',
          ],
          solution: 'hf = 8.46×10⁻²⁶ J and 2kT = 8.56×10⁻²¹ J. The ratio is 9.88×10⁻⁶, about 10 parts per million. At 1.5 T it is half that.',
          after: 'Ten in a million. The excess doubles with the field, which is the main reason 3 T images can be sharper or faster.',
        },
      },
      { say: "MRI works anyway because a milliliter of water holds about 7 × 10²² protons. Ten per million of that is still a huge number of spins." },
      { pause: 'Any questions so far? The physics is lesson 8 again, with protons. Ask if the excess fraction seems too small to work.' },
      {
        say: "Now the part of the job that keeps people alive. The rules come from the American College of Radiology and from device labeling standards.",
        board: {
          title: 'MRI safety: the standards',
          lines: [
            'The magnet is always on, even with no scan',
            'Steel objects become projectiles: screen everyone',
            'ACR zones I–IV; Zone IV is the magnet room',
            'Implants: MR Safe, MR Conditional or MR Unsafe',
            'Radio heating limited by SAR, in W/kg',
          ],
        },
      },
      { say: "An implant labeled MR Conditional is safe only under its listed conditions: field strength, heating limit and more." },
      { say: "So clearance at 1.5 T is not clearance at 3 T. Screening asks for the exact device and its labeling, every time, and the MR safety officer decides." },
      {
        check: {
          ask: 'A patient\'s implant is labeled MR Conditional at 1.5 T only. The 3 T has the earlier slot. What do you do?',
          replies: ['Use the 3 T to save time', 'Book the 1.5 T and follow the implant\'s listed conditions', 'Scan on 3 T at a lower power', 'Ask the patient to decide'],
          right: 1,
          why: 'The label is the limit. The scan goes on the 1.5 T under the device\'s conditions, with the site\'s MR safety officer signing off. Convenience never overrides a label.',
        },
      },
      { say: "Ethics here is plain. You never wave a patient through to save time. People have died from objects pulled into MRI magnets." },
      { say: "Now the email. The new coordinator writes: can we share coils between the two scanners? Answer first, one number, the reason, and a next step." },
      {
        code: {
          title: 'Reply to the coordinator',
          kind: 'write',
          prompt: 'Write a reply of 60 to 130 words to the coordinator: can the hospital share receive coils between the 1.5 T and 3 T scanners? Answer first, give the two frequencies, then a next step.',
          starter: 'Hi,',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Gives the 3 T frequency (about 128 MHz)', uses: '12[78]' },
            { name: 'Gives the 1.5 T frequency (about 64 MHz)', uses: '6[34]' },
            { name: 'Says MHz', uses: 'MHz' },
            { name: 'Talks about the coils', uses: 'coil', flags: 'i' },
          ],
          hints: [
            'Lead with the answer: no, each coil is tuned to its own scanner\'s frequency.',
            'Give 63.9 MHz for 1.5 T and 127.7 MHz for 3 T, then a next step such as labeling the coils by scanner.',
          ],
          solution: 'Hi Maria, short answer: no, we cannot share receive coils between the two scanners. Each coil is a radio antenna tuned to its scanner\'s frequency. The 1.5 T scanner works at 63.9 MHz and the 3 T at 127.7 MHz, twice as high, so a 1.5 T coil will not pick up the 3 T signal properly. Using the wrong coil can also be a heating risk. Next step: I will label each coil by scanner and send you the list of coils the vendor certified for the 3 T by Thursday.',
          review: 'The professor looks for the answer first, both frequencies with units, a correct reason, and a concrete next step in plain language.',
          after: 'Clear, short and correct. A coordinator can act on that today, which is the standard.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a higher-field MRI scanner gives a stronger signal, and why its coils must differ.',
          look: ['frequency', 'excess', 'levels', 'tuned'],
          model: 'A stronger field splits the two spin levels further, so a slightly larger excess of spins sits in the lower level and the signal grows. The resonance frequency also rises with the field, so the coils must be tuned to it.',
        },
      },
      { say: "Next case: a company that makes quantum dots for TV screens, and a product manager who wants exactly the right green." },
    ],
    recap: [
      'Protons resonate at 42.58 MHz per tesla: 63.9 MHz at 1.5 T and 127.7 MHz at 3 T.',
      'The signal comes from a spin excess of about hf/2kT, near 10 per million at 3 T; it doubles with the field.',
      'Coils are tuned antennas and are certified for one field strength.',
      'MR Conditional implants are scanned only under their listed conditions, with screening every time.',
    ],
    words: [
      { term: 'Larmor frequency', means: 'the resonance frequency of a spin in a field; 42.58 MHz per tesla for protons' },
      { term: 'receive coil', means: 'the tuned antenna placed near the body to pick up the MRI signal' },
      { term: 'MR Conditional', means: 'an implant label: safe in MRI only under the listed conditions' },
      { term: 'SAR', means: 'specific absorption rate, the radio power absorbed per kilogram of tissue' },
      { term: 'medical physicist', means: 'a trained, certified physicist who oversees imaging and radiation safety in a hospital' },
    ],
    homework: {
      deed: 'Write a one-page MRI safety explainer from official sources',
      how: '1. Read the FDA\'s MRI page and its notes on safety.\n2. Write one page in plain language: what the magnet does, why it is always on, and what screening asks.\n3. Include the 63.9 MHz and 127.7 MHz figures and why they differ.\n4. List your sources at the bottom and save the page. About 40 minutes.',
      link: 'https://www.fda.gov/radiation-emitting-products/medical-imaging/mri-magnetic-resonance-imaging',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'phys302-10',
    title: 'Quantum dots: sizing a dot for a display maker',
    minutes: 14,
    goals: [
      'Estimate a quantum dot\'s emission from its size with a box model',
      'Say what the model misses and how size is really set in industry',
      'Report a size estimate to a product manager with its limits',
    ],
    steps: [
      {
        say: "Case two. You work for a company that makes quantum-dot film for TVs. The product manager asks: what dot size gives green light at 530 nm?",
        board: {
          title: 'On the Job: Tuning a Quantum Dot',
          lines: [
            'The case: a display team needs green',
            'A box estimate with real material numbers',
            'How the size is really set: measurement',
            'Safety and the rules on cadmium',
          ],
        },
      },
      { say: "Quantum dots are semiconductor crystals a few nanometers across. The 2023 Nobel Prize in Chemistry went to Bawendi, Brus and Ekimov for them." },
      { say: "Light lifts an electron across the band gap, leaving a hole. Both are trapped in the tiny crystal, and confinement adds energy, as in your box." },
      {
        say: "Here is a common first estimate, with numbers for cadmium selenide, the classic dot material.",
        board: {
          title: 'A first estimate',
          lines: [
            'E_photon ≈ E_gap + confinement energy',
            'Confinement ≈ 0.376 eV·nm² × (1/mₑ* + 1/mₕ*) / L²',
            'CdSe: E_gap = 1.74 eV, mₑ* = 0.13, mₕ* = 0.45',
            'Together: confinement ≈ 3.73 eV·nm² / L²',
          ],
        },
      },
      { say: "The starred masses are effective masses, as fractions of the free electron's. They say how freely the electron and hole move in the crystal." },
      { say: "Worked example: L = 5 nm. Confinement = 3.73 ÷ 25 = 0.149 eV. E = 1.74 + 0.149 = 1.889 eV. λ = 1240 ÷ 1.889 = 656 nm, red." },
      {
        check: {
          ask: 'The 5 nm estimate glows red. To get green, which is higher in energy, what must you do to the dots?',
          replies: ['Make them larger', 'Make them smaller', 'Keep the size and add more dots', 'Use a stronger light to excite them'],
          right: 1,
          why: 'Confinement energy grows as 1/L². Smaller dots add more energy, which moves the light toward green and blue. Size is the color knob.',
        },
      },
      {
        solve: {
          title: 'The size for green',
          prompt: 'Using E = 1.74 + 3.73 / L² (eV, L in nm) and E = 1240 / λ, what size L gives 530 nm light? Answer in nanometers.',
          answer: 2.49,
          tolerance: 0.03,
          unit: 'nm',
          hints: [
            'E = 1240 / 530 = 2.340 eV, so the confinement must be 2.340 − 1.74 = 0.600 eV.',
            'L² = 3.73 / 0.600 = 6.22. Take the square root.',
          ],
          solution: 'E = 1240 / 530 = 2.340 eV. Confinement = 2.340 − 1.74 = 0.600 eV. L² = 3.73 / 0.600 = 6.22 nm², so L = 2.49 nm.',
          after: 'About 2.5 nm by the model. Now we must be honest about the model.',
        },
      },
      { say: "Real 5 nm CdSe dots glow near 610 to 620 nm, not 656. A one-way box is a crude stand-in for a round dot confined in all three directions." },
      { say: "It also ignores the pull between electron and hole. It gives the direction and a rough size, but not give the size you write on a production order." },
      {
        say: "In industry, size is set by measurement. A chemist grows a batch, measures its spectrum, and reads the size from a published sizing curve.",
        board: {
          title: 'How the job is really done',
          lines: [
            'Grow a batch; stop the growth at the right time',
            'Measure absorption and emission spectra',
            'Read the size from a published sizing curve',
            'Report the peak λ and its width (FWHM)',
            'Report quantum yield: light out per light in',
          ],
        },
      },
      { pause: 'Any questions so far? A model that is close but not right is normal at work. Ask how you would decide when it is close enough.' },
      {
        check: {
          ask: 'Why does the display team care about the width (FWHM) of the emission peak?',
          replies: ['A narrow peak gives a purer color', 'A wide peak lasts longer', 'The width sets the dot\'s price', 'The width does not matter'],
          right: 0,
          why: 'A spread of sizes in a batch spreads the colors. A narrow peak means a pure, saturated green, which is the whole selling point of a quantum-dot screen.',
        },
      },
      {
        say: "Cadmium is toxic, so the work has rules. Many TV makers have moved to cadmium-free indium phosphide dots for this reason.",
        board: {
          title: 'Safety and rules',
          lines: [
            'Cadmium compounds are toxic: gloves, fume hood',
            'Read the safety data sheet (SDS) for every chemical',
            'EU RoHS: at most 0.01% cadmium in each material',
            'Cadmium-free choice: indium phosphide (InP)',
          ],
        },
      },
      { say: "Now report to the product manager. Give the estimate, say plainly what it can and cannot tell her, and name the next step." },
      {
        code: {
          title: 'Reply to the product manager',
          kind: 'write',
          prompt: 'Write a reply of 60 to 130 words: what dot size gives 530 nm green? Give the model\'s estimate, say it is rough, and name the measurement that will set the real size.',
          starter: '',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Gives the 530 nm target', uses: '530' },
            { name: 'Gives the 2.5 nm estimate', uses: '2\\.[45]' },
            { name: 'Says it is an estimate or a model', uses: '(estimate|model|rough)', flags: 'i' },
            { name: 'Names a measurement', uses: '(measur|spectr|test batch)', flags: 'i' },
          ],
          hints: [
            'Start with the number: the simple model gives about 2.5 nm.',
            'Then say the model is rough, and that a test batch will be measured and sized from its spectrum.',
          ],
          solution: 'Hi Sam, for 530 nm green the simple box model gives a CdSe dot about 2.5 nm across. Please treat that as a rough estimate: the model treats the dot as a simple one-way box and can be off by tens of nanometers. The real size will come from a test batch. We will grow it, measure its emission spectrum, and read the size from the published sizing curve. I will send you the measured peak and its width by next Wednesday.',
          review: 'The professor looks for the estimate with its unit, an honest statement of its limits, and a concrete measurement as the next step.',
          after: 'That is how to report a model at work: the number, its limits, and how it will be checked.',
        },
      },
      {
        note: {
          prompt: 'What would you tell a manager who wants a production number from a simple model alone?',
          example: 'The model gives the direction and a rough size. Before we build, we measure a test batch, because real dots differ from the model.',
        },
      },
      { say: "Next case: a shared tunneling microscope, blurry images, and a handoff note the next user can act on." },
    ],
    recap: [
      'A dot glows at about E_gap plus a confinement energy that grows as 1/L²: smaller dots, bluer light.',
      'The CdSe box estimate gives about 2.5 nm for 530 nm green, but it is rough: it ran too red for 5 nm dots.',
      'Industry sets size by measuring each batch\'s spectrum and reading a sizing curve; FWHM sets color purity.',
      'Cadmium is toxic and limited under EU RoHS; many displays now use cadmium-free InP dots.',
    ],
    words: [
      { term: 'quantum dot', means: 'a semiconductor crystal a few nanometers across whose color is set by its size' },
      { term: 'band gap', means: 'the energy needed to lift an electron into the conduction band of a semiconductor' },
      { term: 'effective mass', means: 'the mass an electron or hole seems to have as it moves in a crystal' },
      { term: 'FWHM', means: 'full width at half maximum, the width of a spectral peak' },
      { term: 'quantum yield', means: 'the fraction of absorbed photons that come back out as light' },
    ],
    homework: {
      deed: 'Summarize the 2023 Nobel quantum-dot work in one page',
      how: '1. Read the Nobel Prize summary of the 2023 Chemistry prize.\n2. Write one page: who did what, how size sets color, and two products that use dots.\n3. Add your own 2.5 nm estimate for green and one sentence on why real dots differ.\n4. Save the page with its sources. About 35 minutes.',
      link: 'https://www.nobelprize.org/prizes/chemistry/2023/summary/',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'phys302-11',
    title: 'The tunneling microscope: a shared instrument on the job',
    minutes: 14,
    goals: [
      'Explain how a scanning tunneling microscope uses the tunneling current',
      'Troubleshoot a blurry image in a sensible order',
      'Write a handoff note at a shared facility',
    ],
    steps: [
      {
        say: "Case three. You are the staff scientist at a university's shared scanning tunneling microscope. A grad student reports blurry, streaky images.",
        board: {
          title: 'On the Job: The Tunneling Microscope',
          lines: [
            'The case: streaky images at a shared STM',
            'How the current maps the surface',
            'Troubleshooting, one change at a time',
            'A handoff note the next user can act on',
          ],
        },
      },
      {
        say: "Start with how the instrument works. Every part of it rests on the tunneling you computed in lesson 6.",
        board: {
          title: 'How an STM sees atoms',
          lines: [
            'A sharp metal tip; a bias of about 0.1 to 1 V',
            'Gap under a nanometer: electrons tunnel',
            'Current I ∝ e^(−2κd), κ ≈ 10.9 nm⁻¹ for 4.5 eV',
            'Feedback holds I fixed; the tip height maps the surface',
          ],
        },
      },
      { say: "From lesson 6: 0.1 nm more gap cuts the current to about 11 percent. Atoms on a surface stand only a fraction of that tall." },
      {
        solve: {
          title: 'A bump of one hundredth of a nanometer',
          prompt: 'With κ = 10.86 nm⁻¹, the gap grows by 0.010 nm. The current is multiplied by e^(−2κ × 0.010). To what percent of its value does it fall?',
          answer: 80.5,
          tolerance: 0.5,
          unit: '%',
          hints: [
            '2κ × 0.010 = 2 × 10.86 × 0.010 = 0.217.',
            'e^(−0.217) = 0.805. Write it as a percent.',
          ],
          solution: 'The exponent is 2 × 10.86 × 0.010 = 0.217, and e^(−0.217) = 0.805. The current falls to about 80.5%: a fifth of it gone from a hundredth of a nanometer.',
          after: 'A twenty percent change from a hundredth of a nanometer. The feedback loop sees that easily, which is why an STM resolves atoms.',
        },
      },
      { say: "Turn that around. A footstep in the hall moves the floor by far more than 0.01 nm. That is why STMs sit on vibration isolation, often in a basement." },
      {
        check: {
          ask: 'The streaks start every time the building\'s air handler switches on. What is the most likely cause?',
          replies: ['The sample has changed', 'Vibration from the air handler reaching the microscope', 'The laws of tunneling changed', 'The bias voltage is too high'],
          right: 1,
          why: 'A pattern tied to a machine starting points to vibration or electrical noise. The tunneling current is so sensitive that tiny motions show up as streaks.',
        },
      },
      {
        say: "A troubleshooting order saves hours. Start with what is cheap to check, and change one thing at a time, or you will never know what fixed it.",
        board: {
          title: 'Troubleshooting, in order',
          lines: [
            'Logbook first: what changed since it last worked?',
            'Tip: a blunt or doubled tip gives ghost images',
            'Vibration and noise: isolation on? Pumps off?',
            'Sample: clean surface? Sensible bias and current?',
            'One change at a time, and write each one down',
          ],
        },
      },
      { say: "A tip that suddenly shows every atom twice has picked up a second point. Staff often fix it with a short voltage pulse, done by the procedure." },
      { say: "Here the logbook shows the last good images came before a pump was added on the same bench. You move the pump, and the streaks stop." },
      { pause: 'Any questions so far? Ask about any step of the order. At a shared instrument, the order matters as much as the physics.' },
      {
        say: "A shared instrument has rules, because everyone depends on it. They live in the facility's standard operating procedure.",
        board: {
          title: 'Working at a shared facility',
          lines: [
            'Train and be signed off before using it alone',
            'Follow the SOP; book your time',
            'Log date, tip, bias, current and any problem',
            'Cryogens: trained users only, face shield and gloves',
          ],
        },
      },
      { say: "Those rules are not red tape. One untrained user can crash a tip or break an instrument that a dozen research groups share." },
      { say: "Many STMs run cold, with liquid nitrogen or helium. Those can burn skin and push oxygen out of a closed room, so only trained users handle them." },
      {
        check: {
          ask: 'Why should every user log each session, even a session where nothing went wrong?',
          replies: ['It is only for billing', 'So the next user and the staff can trace when a problem began', 'Because the microscope requires it to start', 'It is not useful when nothing went wrong'],
          right: 1,
          why: 'The good sessions are the baseline. When something breaks, the log shows what changed and when, which is exactly how today\'s pump was found.',
        },
      },
      { say: "Now the handoff note. The grad student needs to know what you found and what to do next. Short, specific, and in the logbook where it will be seen." },
      {
        code: {
          title: 'A handoff note in the logbook',
          kind: 'write',
          prompt: 'Write a logbook handoff note of 50 to 120 words: what caused the streaks, what you changed, how you checked it, and what the next user should do.',
          starter: 'Streaks fixed.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Names the cause: vibration or the pump', uses: '(vibrat|pump)', flags: 'i' },
            { name: 'Says what you checked', uses: '(test|check|scan|image)', flags: 'i' },
            { name: 'Mentions the tip', uses: 'tip', flags: 'i' },
            { name: 'Tells the next user what to do', uses: '(next|please|do not|don\'t)', flags: 'i' },
          ],
          hints: [
            'Cause first: a new vacuum pump on the same bench was shaking the stage.',
            'Then what you changed (moved the pump), how you checked (a test scan), the tip\'s state, and one instruction for the next user.',
          ],
          solution: 'Streaks fixed. The cause was vibration from the new vacuum pump that was placed on the same bench as the microscope. I moved the pump to the floor stand and turned the isolation back on. A test image on gold afterward showed clean atomic rows with no streaks. The tip is unchanged and still sharp. Next user: please do not put pumps or other equipment on the STM bench, and log any streaks with the time they began.',
          review: 'The professor looks for cause, change, check and next step, in specific words a stranger could act on.',
          after: 'A stranger could pick that up tomorrow and know exactly what happened. That is a good handoff.',
        },
      },
      {
        note: {
          prompt: 'Write the order you would troubleshoot any shared instrument in, and why you change one thing at a time.',
          example: 'Logbook, then the parts most likely to fail, then the setup, then the sample. One change at a time, so I know which change fixed it.',
        },
      },
      { say: "Last case of the unit: a quantum computing team, and the statistics of results that come back as zeros and ones." },
    ],
    recap: [
      'An STM holds a tunneling current fixed with feedback; the tip height maps the surface atom by atom.',
      'With κ ≈ 10.9 nm⁻¹, a 0.01 nm change moves the current by about 20%, so vibration must be tiny.',
      'Troubleshoot in order: logbook, tip, vibration and noise, sample, changing one thing at a time.',
      'A shared facility runs on training, an SOP, a logbook and handoff notes a stranger can act on.',
    ],
    words: [
      { term: 'STM', means: 'scanning tunneling microscope, which maps a surface with a tunneling current' },
      { term: 'feedback loop', means: 'a control that adjusts the tip height to keep the current constant' },
      { term: 'vibration isolation', means: 'springs, damping and heavy mounts that keep floor motion from the instrument' },
      { term: 'SOP', means: 'standard operating procedure, the written steps for using an instrument' },
      { term: 'cryogen', means: 'a very cold liquid such as liquid nitrogen or helium' },
    ],
    homework: {
      deed: 'Write a one-page procedure and log for an instrument you use',
      how: '1. Pick a tool you use at home or work: a printer, a 3D printer, a sewing machine or a microscope.\n2. Write a one-page procedure: before you start, steps, common problems, and a troubleshooting order.\n3. Add a log table and fill in your next three uses.\n4. Keep the page by the tool. About 30 minutes.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'phys302-12',
    title: 'Qubits: reading results for a quantum computing team',
    minutes: 14,
    goals: [
      'Predict measurement counts for a simple one-qubit circuit',
      'Use shot noise to judge whether hardware matches simulation',
      'Write a results summary with error bars and no hype',
    ],
    steps: [
      {
        say: "Case four. You join a team that writes software for quantum computers. A manager asks whether last night's hardware runs match the simulation.",
        board: {
          title: 'On the Job: Reading Qubit Results',
          lines: [
            'The case: hardware against simulation',
            'A qubit is a two-state system',
            'Shots, counts and their scatter',
            'A results summary without hype',
          ],
        },
      },
      {
        say: "A qubit is a two-state system, the same math as spin from lesson 8. Only the names change.",
        board: {
          title: 'A qubit',
          lines: [
            'State: α|0⟩ + β|1⟩,   |α|² + |β|² = 1',
            '|0⟩ is like spin up, |1⟩ like spin down',
            'A gate is a matrix; a circuit is a product of them',
            'Ry(θ)|0⟩ = cos(θ/2)|0⟩ + sin(θ/2)|1⟩',
          ],
        },
      },
      { say: "A rotation gate turns the state part way from |0⟩ toward |1⟩. The angle sets the probabilities, which is how circuits are tuned." },
      { say: "The team writes circuits in Qiskit, the open-source Python toolkit from IBM, and runs each one many times. Each run is a shot, and gives 0 or 1." },
      {
        check: {
          ask: 'A Hadamard gate turns |0⟩ into (|0⟩ + |1⟩)/√2. If you measure, what is the probability of 1?',
          replies: ['0', '1/√2', '1/2', '1'],
          right: 2,
          why: 'P(1) = |1/√2|² = 1/2. This is the +x state from lesson 8: equal chances, a quantum coin.',
        },
      },
      {
        solve: {
          title: 'Expected counts from a rotation',
          prompt: 'A circuit applies Ry(60°) to |0⟩, then measures, for 1000 shots. Using P(1) = sin²(θ/2), how many 1s do you expect?',
          answer: 250,
          unit: 'counts',
          hints: [
            'θ/2 = 30°, and sin 30° = 0.5.',
            'P(1) = 0.5² = 0.25. Multiply by 1000 shots.',
          ],
          solution: 'P(1) = sin²(30°) = 0.25. Expected count = 0.25 × 1000 = 250 ones, and 750 zeros.',
          after: 'You will almost never get exactly 250. The real question is how far off is normal.',
        },
      },
      {
        say: "Counts scatter even on a perfect machine, because each shot is random. This is shot noise, and it follows the binomial distribution.",
        board: {
          title: 'Shot noise',
          lines: [
            'Counts follow a binomial distribution',
            'Standard deviation: σ = √(N p (1 − p))',
            '1000 shots at p = 0.25: σ ≈ 13.7',
            'Within about 2σ of expected: no sign of error',
          ],
        },
      },
      {
        solve: {
          title: 'Shot noise for a quantum coin',
          prompt: 'A Hadamard circuit (p = 0.5) is run for 4000 shots. Using σ = √(N p (1 − p)), what is the standard deviation of the count of 1s?',
          answer: 31.6,
          tolerance: 0.2,
          unit: 'counts',
          hints: [
            'N p (1 − p) = 4000 × 0.5 × 0.5.',
            'That is 1000. Take its square root.',
          ],
          solution: 'σ = √(4000 × 0.5 × 0.5) = √1000 = 31.6. So counts from about 1937 to 2063 (2σ either side of 2000) are normal.',
          after: 'Four times the shots, only twice the σ. Relative scatter shrinks as 1/√N.',
        },
      },
      {
        lab: {
          title: 'Shots by coin',
          at: 2,
          intro: 'Come to the side table. Two coins make one shot: both heads counts as a 1, which happens with p = 1/4, like our Ry(60°) circuit.',
          steps: [
            {
              do: 'Flip the pair 40 times and count the 1s',
              see: 'You get 13 ones. The expectation is 10, and σ = √(40 × 0.25 × 0.75) = 2.7.',
            },
            {
              do: 'Judge your 13',
              ask: '13 is 3 above 10, about 1.1σ. Is that a sign the coins are unfair?',
              replies: ['Yes, 13 is not 10', 'No, 1.1σ is ordinary scatter'],
              right: 1,
              why: 'About a third of honest runs land more than 1σ from the expected value. Nothing here points to a problem.',
            },
            {
              do: 'Pool the whole class: 400 shots, 140 ones',
              ask: 'Expected 100, σ = 8.7. 140 is 4.6σ high. What now?',
              replies: ['Still ordinary scatter', 'Something real is off: check the coins or the counting'],
              right: 1,
              why: 'A 4.6σ gap almost never happens by chance. Something is biased: a weighted coin, or a miscounted tally. On hardware it would be gate or readout error.',
            },
          ],
          record: 'In your own words: why did a rate of about one in three mean nothing at 40 shots but something at 400?',
          after: 'More shots shrink the relative scatter, so real errors stand out. That is why teams run thousands of shots.',
        },
      },
      { pause: 'Any questions so far? The statistics here are the same as in any lab. Ask if σ still feels mysterious.' },
      { say: "Pooling shots shrinks the relative scatter. That is why teams run thousands of shots before they believe a difference." },
      { say: "Real hardware adds errors beyond shot noise. Qubits relax and lose their phase over time, called T1 and T2, and readout itself mislabels some shots." },
      {
        say: "Now the case's actual numbers. Put them side by side and measure the gap in units of σ.",
        board: {
          title: 'Hardware against simulation',
          lines: [
            'Circuit: Ry(60°), 1000 shots',
            'Hardware: 282 ones',
            'Simulation: 250 expected, σ = 13.7',
            'Gap: 32 counts, about 2.3σ',
          ],
        },
      },
      {
        check: {
          ask: 'The hardware gave 282 ones against 250 ± 13.7. What is the fair conclusion?',
          replies: ['It is a perfect match', 'A real difference is likely; check the readout calibration and rerun', 'The simulation is wrong', 'Quantum computers do not work'],
          right: 1,
          why: 'At 2.3σ, chance is unlikely but possible. The professional step is to check the known suspects, such as readout error, and rerun with more shots.',
        },
      },
      { say: "2.3σ is a judgment call. Chance gives a gap that big about 2 times in 100, so it is worth checking, but not yet worth an alarm." },
      { say: "Ethics matter in this field because it is full of hype. Report what you saw, with its error bars, and never call a small test a quantum advantage." },
      { say: "Now the summary for your manager. The result, the expected value with σ, what it means, and the next step." },
      {
        code: {
          title: 'A results summary',
          kind: 'write',
          prompt: 'Write a summary of 60 to 130 words for your manager: hardware gave 282 ones in 1000 shots, the simulation expects 250 ± 13.7. Say what it means and what you will do next.',
          starter: 'The hardware works.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Gives the hardware count, 282', uses: '282' },
            { name: 'Gives the expected 250', uses: '250' },
            { name: 'Uses σ or standard deviation', uses: '(σ|sigma|standard deviation)', flags: 'i' },
            { name: 'Names readout or calibration', uses: '(readout|calibrat)', flags: 'i' },
          ],
          hints: [
            'Start with the result: 282 ones against 250 expected, a gap of about 2.3σ.',
            'Say it is probably a real error, not chance, name readout calibration as the first suspect, and give a next step.',
          ],
          solution: 'Last night\'s Ry(60°) run gave 282 ones in 1000 shots. The simulation expects 250, with a standard deviation of 13.7 from shot noise alone. The gap of 32 counts is about 2.3σ, so it is probably a real hardware error rather than chance. The likeliest cause is readout error, which shifts counts in one direction. Next, I will apply the latest readout calibration and rerun with 8000 shots, and send you both results by Friday.',
          review: 'The professor looks for both numbers, the gap in σ, a careful conclusion without hype, and a concrete next step.',
          after: 'Numbers, uncertainty, a careful conclusion and a next step. That is a summary a manager can trust.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between shot noise and hardware error, and how you tell them apart.',
          look: ['random', 'σ', 'shots', 'error'],
          model: 'Shot noise is the random scatter of counts even on a perfect machine, about √(Np(1 − p)). Hardware error shifts the counts away from the expected value. A gap of many σ, or one that stays with more shots, points to hardware error.',
        },
      },
      { say: "That ends the job cases. Next unit is your own project, carried from plan to finish over four lessons." },
    ],
    recap: [
      'A qubit is a two-state system: Ry(θ)|0⟩ gives P(1) = sin²(θ/2), so Ry(60°) gives 1 a quarter of the time.',
      'Counts scatter with σ = √(Np(1 − p)): 13.7 for 1000 shots at p = 0.25.',
      'Compare hardware with simulation in units of σ; a gap of 2σ or more calls for checks and a rerun.',
      'Report counts, error bars and a careful conclusion. Never call a small test a quantum advantage.',
    ],
    words: [
      { term: 'qubit', means: 'a quantum two-state system used to store and process information' },
      { term: 'shot', means: 'one run of a quantum circuit, ending in one measured result' },
      { term: 'shot noise', means: 'the random scatter of counts that comes from a finite number of shots' },
      { term: 'readout error', means: 'a measurement that reports the wrong result, 0 for 1 or 1 for 0' },
      { term: 'Qiskit', means: 'IBM\'s open-source Python toolkit for building and running quantum circuits' },
    ],
    homework: {
      deed: 'Run a one-qubit circuit in a free simulator and log the counts',
      how: '1. Open Quirk, a free quantum circuit simulator in your browser; no account is needed.\n2. Build a circuit with a Hadamard gate on one qubit and a measurement.\n3. Note the probability it shows, then flip a coin 100 times as your own "shots" and compare with 50 ± 5.\n4. Save a screenshot and your tally. About 25 minutes.',
      link: 'https://algassert.com/quirk',
    },
  },

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'phys302-13',
    title: 'Your project: plan a Schrödinger solver',
    minutes: 13,
    goals: [
      'Choose a project question with a test you can pass or fail',
      'Write the Schrödinger equation in natural units and the shooting method',
      'Write a one-page plan for a spreadsheet solver',
    ],
    steps: [
      {
        say: "This unit is one project, yours to keep. You will build a working Schrödinger solver in a free spreadsheet, test it, and show it.",
        board: {
          title: 'Your Project: Plan a Schrödinger Solver',
          lines: [
            'One project, four lessons: plan, build, check, show',
            'A spreadsheet that finds quantum energy levels',
            'Tested where the answer is known',
            'Today: the plan, on one page',
          ],
        },
      },
      { say: "Why this project? Working physicists rarely solve such equations by hand. They solve them numerically, then test against cases with known answers." },
      { say: "That skill carries to any job with models: engineering, finance, climate, chips. Build it, test it, and say how far to trust it." },
      {
        say: "First, clear away the constants. Choose units where ħ, m and the oscillator's ω are all 1. The equation becomes very simple.",
        board: {
          title: 'Natural units',
          lines: [
            'Set ħ = m = ω = 1',
            'Schrödinger: ψ″ = 2(V − E) ψ',
            'Oscillator: V = x²/2,  exact Eₙ = n + ½',
            'Targets: E₀ = 0.5 and E₁ = 1.5',
          ],
        },
      },
      { say: "Knowing the answer in advance is the point. It is how you will prove the solver works before you trust it on anything new." },
      {
        say: "The method is called shooting. Guess an energy, step ψ outward, and watch what the far end does.",
        board: {
          title: 'The shooting method',
          lines: [
            'Guess E',
            'Step ψ outward from x = 0 with a small step h',
            'ψᵢ₊₁ = 2ψᵢ − ψᵢ₋₁ + h² · 2(V(xᵢ) − E) ψᵢ',
            'Watch the tail at large x: up, or down?',
            'Adjust E until the tail stays near zero',
          ],
        },
      },
      { say: "The step rule is the second derivative written as a difference: (ψᵢ₊₁ − 2ψᵢ + ψᵢ₋₁)/h² = ψ″. Solve that for ψᵢ₊₁ and you have it." },
      { say: "Starting values: the ground state is even, so ψ₀ = 1 and ψ₁ = 1 − h²E. The first excited state is odd, so ψ₀ = 0 and ψ₁ = h." },
      {
        check: {
          ask: 'Why does a wrong guess of E make the tail of ψ run off to huge values?',
          replies: ['The spreadsheet has a bug', 'Only true energies give a ψ that dies away; others pick up a growing part', 'Because h is too large', 'Because ψ was not normalized'],
          right: 1,
          why: 'Far from the center the equation has a growing and a dying solution. Only at an allowed energy is the growing part exactly absent; otherwise it takes over.',
        },
      },
      {
        solve: {
          title: 'One step by hand',
          prompt: 'Take h = 0.1 and E = 0.5. At x = 0.1, V = 0.005. With ψ₀ = 1.000 and ψ₁ = 0.995, use ψ₂ = 2ψ₁ − ψ₀ + h² · 2(V − E) · ψ₁. What is ψ₂, at x = 0.2?',
          answer: 0.9801,
          tolerance: 0.0003,
          hints: [
            '2(V − E) = 2(0.005 − 0.5) = −0.99, and h² = 0.01.',
            '0.01 × (−0.99) × 0.995 = −0.00985. Then 2 × 0.995 − 1.000 − 0.00985.',
          ],
          solution: '2ψ₁ − ψ₀ = 1.990 − 1.000 = 0.990. The correction is 0.01 × (−0.99) × 0.995 = −0.00985. ψ₂ = 0.990 − 0.00985 = 0.9801.',
          after: 'The exact e^(−x²/2) at x = 0.2 is 0.9802. One step, and already close. That is a good sign for the plan.',
        },
      },
      { say: "How big a step? With h = 0.1 and x from 0 to 5 you need 51 rows. Small enough to check by eye, and big enough to work." },
      { pause: 'Any questions so far? Ask about the step rule now. Next lesson you will type it, and it is easier to fix on paper.' },
      {
        say: "Now the plan itself, one page. A good plan names a question, a tool, a test of success, and a schedule.",
        board: {
          title: 'Your one-page plan',
          lines: [
            'Question: does my solver find E₀ and E₁ to 0.1%?',
            'Tool: Google Sheets or LibreOffice Calc (free)',
            'Layout: columns x, V, ψ; h and E in their own cells',
            'Success: E₀ within 0.0005, E₁ within 0.0015 (0.1%)',
            'Schedule: build, check, show: one session each',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best success test for this project?',
          replies: ['The solver looks right', 'E₀ comes out within 0.1% of 0.5', 'The chart is pretty', 'It runs without errors'],
          right: 1,
          why: 'A good test is a number you can pass or fail. 0.1% of 0.5 is 0.0005; either your solver meets it or it does not.',
        },
      },
      {
        note: {
          prompt: 'Write your project question, your tool, and your success test, each in one line.',
          example: 'Can a spreadsheet find the oscillator\'s two lowest energies? Tool: Google Sheets. Success: E₀ = 0.5 and E₁ = 1.5 to within 0.1%.',
        },
      },
      { say: "A plan also protects you. When you are stuck halfway, the success test tells you exactly what you are still trying to show." },
      { say: "Your homework is the plan, written in real life, and the empty sheet set up. Next lesson we fill it in together." },
    ],
    recap: [
      'The project: a spreadsheet that solves the Schrödinger equation and is tested where the answer is known.',
      'In units with ħ = m = ω = 1, ψ″ = 2(V − E)ψ, and the oscillator has Eₙ = n + ½.',
      'Shooting: step ψ out with ψᵢ₊₁ = 2ψᵢ − ψᵢ₋₁ + 2h²(V − E)ψᵢ and adjust E until the tail stays small.',
      'A good plan has a question, a tool, a pass-or-fail test and a schedule.',
    ],
    words: [
      { term: 'natural units', means: 'units chosen so constants such as ħ and m equal 1, to make equations simple' },
      { term: 'shooting method', means: 'guessing an energy, stepping ψ outward, and adjusting until the solution behaves' },
      { term: 'finite difference', means: 'a derivative replaced by differences between values on a grid' },
      { term: 'step size', means: 'h, the spacing between grid points' },
      { term: 'success criterion', means: 'a pass-or-fail test, set in advance, for whether a project worked' },
    ],
    homework: {
      deed: 'Write your one-page project plan and set up the empty sheet',
      how: '1. Write one page: question, tool, layout, success test and schedule, as on today\'s board.\n2. Open a free spreadsheet (Google Sheets or LibreOffice Calc).\n3. Put h = 0.1 and E = 0.5 in their own cells, and fill a column with x = 0, 0.1, … 5.0.\n4. Save both files with clear names. About 30 minutes.',
      link: 'https://www.libreoffice.org/discover/calc/',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'phys302-14',
    title: 'Your project: build the solver',
    minutes: 14,
    goals: [
      'Lay out the shooting method in a spreadsheet with fixed cell references',
      'Read the tail of ψ to tell whether E is too high or too low',
      'Find the ground-state energy by bisection and keep a log',
    ],
    steps: [
      {
        say: "Today you build it. Open your sheet beside me and follow along. By the end you will have found a quantum energy level yourself.",
        board: {
          title: 'Your Project: Build the Solver',
          lines: [
            'Set up the columns',
            'Fill the step rule down',
            'Read the tail; bisect on E',
            'Find E₀, then E₁',
          ],
        },
      },
      {
        say: "Here is a layout that works. Copy it exactly the first time; you can make it prettier once it gives the right answer.",
        board: {
          title: 'The layout',
          lines: [
            'F1: h = 0.1      F2: E, your guess',
            'A5 down: x = 0, 0.1, 0.2, … 5.0  (rows 5 to 55)',
            'B5 down: V, as =A5^2/2',
            'C5: 1     C6: =1-$F$1^2*$F$2',
            'C7: =2*C6-C5+$F$1^2*2*(B6-$F$2)*C6, filled down',
          ],
        },
      },
      { say: "The dollar signs keep h and E fixed when you fill the formula down. Forgetting them is the number one bug in this project." },
      { say: "Now add a line chart of column C against column A. Seeing the curve beats reading numbers; you will spot a runaway tail at once." },
      { say: "Why does the tail run away? Away from a true energy, the growing solution, like e^(+x²/2), creeps in and takes over at large x." },
      {
        check: {
          ask: 'For the ground state, the tail of ψ shoots up to large positive values. Is your guess of E too low or too high?',
          replies: ['Too low', 'Too high', 'Exactly right', 'You cannot tell'],
          right: 0,
          why: 'Too little energy means too little curvature back toward zero, so ψ never turns down and runs off upward. Too much energy makes it cross zero and dive negative.',
        },
      },
      {
        say: "Now squeeze the energy between two guesses. This is bisection, and it is how a lot of real numerical software finds a root.",
        board: {
          title: 'Bisection',
          lines: [
            'Find E_low (tail goes up) and E_high (tail goes down)',
            'Try the midpoint; it replaces the end it matches',
            'Each try halves the interval',
            'Ten tries shrink it about a thousand times',
          ],
        },
      },
      {
        solve: {
          title: 'How many tries?',
          prompt: 'You start bisection with E_low = 0.4 and E_high = 0.6, an interval 0.2 wide. Each try halves it. How many tries until the interval is narrower than 0.001?',
          answer: 8,
          unit: 'tries',
          hints: [
            'You need 0.2 / 2ⁿ < 0.001, which means 2ⁿ > 200.',
            '2⁷ = 128 is too small; 2⁸ = 256 is enough.',
          ],
          solution: 'After n tries the width is 0.2 / 2ⁿ. 0.2 / 2⁷ = 0.0016 is still too wide, and 0.2 / 2⁸ = 0.00078 is narrow enough. Eight tries.',
          after: 'Eight. Each try is just typing a new E and looking at the chart.',
        },
      },
      { say: "Write each try in a small log beside the sheet: E, and tail up or down. That log is part of what you will show at the end." },
      { say: "You will never land on the exact energy. You squeeze it between two guesses, and the width of the squeeze is your honest uncertainty." },
      { pause: 'Any questions so far? If your chart looks wrong, check the dollar signs before anything else. Then ask.' },
      { say: "My sheet, with h = 0.1, lands at E₀ = 0.4997. Yours should agree to the last digit if your formulas match mine." },
      {
        solve: {
          title: 'How close did you get?',
          prompt: 'Your solver gives E₀ = 0.4997, and the exact value is 0.5. What is the percent error, |0.4997 − 0.5| / 0.5 × 100?',
          answer: 0.06,
          tolerance: 0.005,
          unit: '%',
          hints: [
            'The difference is 0.0003.',
            '0.0003 / 0.5 = 0.0006. Multiply by 100.',
          ],
          solution: '|0.4997 − 0.5| = 0.0003. 0.0003 / 0.5 = 0.0006 = 0.06%. That passes the plan\'s 0.1% test.',
          after: 'Six hundredths of a percent. Your plan asked for 0.1%, so the ground state passes.',
        },
      },
      {
        say: "Now the first excited state. It is odd, so it needs different starting values and a new search range.",
        board: {
          title: 'The first excited state',
          lines: [
            'Copy the sheet to a new tab',
            'C5: 0     C6: =$F$1   (an odd state starts at zero)',
            'Search between E = 1.4 and 1.6',
            'Expect a value near 1.5',
          ],
        },
      },
      {
        check: {
          ask: 'You click C20 after filling down, and its formula still reads =2*$C$6-$C$5+…. What went wrong?',
          replies: ['E is too high', 'The ψ cells got dollar signs; only h and E should be fixed', 'The chart is broken', 'h is too small'],
          right: 1,
          why: 'Only h and E get dollar signs. If the ψ cells are fixed too, every row steps from C5 and C6 instead of the two rows above it. The ψ references must shift down.',
        },
      },
      { say: "For an odd state ψ starts at zero and rises, so the tail rule is the same: up means E too low, down means too high." },
      {
        explain: {
          ask: 'Explain how the tail of ψ in your sheet tells you whether your guess of E is too high or too low.',
          look: ['tail', 'up', 'down', 'energy'],
          model: 'If E is too low, ψ never curves back enough and its tail runs up. If E is too high, it curves too much, crosses zero and runs down. The true energy sits between the two.',
        },
      },
      { say: "Next lesson you test what you built, and make it better. Bring the sheet and the log." },
    ],
    recap: [
      'Columns x, V and ψ, with h and E in fixed cells; the step rule filled down from row 7.',
      'Dollar signs keep h and E fixed; forgetting them is the most common bug.',
      'Ground state: a tail going up means E is too low, going down means too high; bisect between them.',
      'With h = 0.1 the solver gives E₀ = 0.4997, an error of 0.06%.',
    ],
    words: [
      { term: 'bisection', means: 'finding a value by halving the interval that must contain it, again and again' },
      { term: 'absolute reference', means: 'a spreadsheet cell reference with dollar signs, such as $F$1, that stays fixed when copied' },
      { term: 'percent error', means: 'the size of the difference from the true value, as a percent of the true value' },
      { term: 'odd state', means: 'a wave function with ψ(−x) = −ψ(x), which is zero at the center' },
    ],
    homework: {
      deed: 'Build the solver and find E₀ and E₁ with a bisection log',
      how: '1. Build the sheet from today\'s layout and add a chart of ψ against x.\n2. Bisect on E for the ground state until the interval is under 0.0001 (about 11 tries). Log each try.\n3. Copy to a new tab, set the odd starting values, and find E₁ the same way.\n4. Save the file with both logs. About 45 minutes.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'phys302-15',
    title: 'Your project: check it and make it better',
    minutes: 14,
    goals: [
      'Test the solver against exact answers and against a second system',
      'Show that the error shrinks as h² when the step is halved',
      'Record each fix, and improve the sheet so others can read it',
    ],
    steps: [
      {
        say: "A solver is only as good as its tests. Today you check yours three ways, as a working scientist would before trusting it on a new problem.",
        board: {
          title: 'Your Project: Check and Improve',
          lines: [
            'Test 1: against the exact answer',
            'Test 2: halve the step; the error should drop 4×',
            'Test 3: a second system, the box',
            'Then fix what the tests reveal',
          ],
        },
      },
      {
        say: "Test one you have half done already. Put your numbers beside the exact ones, and write the error for each.",
        board: {
          title: 'Test 1: against the exact answer',
          lines: [
            'E₀ exact 0.5;  yours at h = 0.1: about 0.4997 (0.06%)',
            'E₁ exact 1.5;  yours at h = 0.1: about 1.4984 (0.10%)',
            'E₁ just misses the 0.1% test: test 2 shows the fix',
            'Write both errors in your log',
          ],
        },
      },
      { say: "Test two is convergence. This step rule has an error that shrinks as h². Halve the step, and the error should drop to about a quarter." },
      { say: "When you halve h, double the rows, so x still reaches 5.0. Stop at 2.5 and you read the tail too early." },
      {
        solve: {
          title: 'Predict the error at half the step',
          prompt: 'At h = 0.1 the error in E₀ is 0.000312. The error shrinks as h². Predict the error at h = 0.05, in units of 10⁻⁵.',
          answer: 7.8,
          tolerance: 0.2,
          unit: '× 10⁻⁵',
          hints: [
            'Halving h multiplies h² by 1/4.',
            '0.000312 / 4 = 0.000078.',
          ],
          solution: 'The error goes as h², so halving h divides it by 4: 0.000312 / 4 = 0.000078 = 7.8 × 10⁻⁵.',
          after: 'Now check it against your sheet. A prediction that comes true is strong evidence the solver is right.',
        },
      },
      { say: "My sheet gives 0.49992 at h = 0.05, an error of 0.00008. The prediction holds. If yours does not drop about fourfold, check the rows reach x = 5." },
      {
        check: {
          ask: 'You halve h, and the error grows instead of shrinking. What is the most likely reason?',
          replies: ['The method has no error', 'The rows still end at x = 2.5, so the tail is read too early', 'Halving h never helps', 'The exact answer is wrong'],
          right: 1,
          why: 'With half the step and the same number of rows, the grid only reaches x = 2.5. The tail test there is too weak to pin down E: it lands near 0.505. Fill the rows out to x = 5.',
        },
      },
      {
        say: "Test three is a different system, so you know the solver is not tuned to one problem. Use the infinite box from lesson 2.",
        board: {
          title: 'Test 3: a different system',
          lines: [
            'Box from x = 0 to 1: V = 0 inside',
            'Start ψ₀ = 0, ψ₁ = h; want ψ = 0 at x = 1',
            'Exact, with ħ = m = 1: Eₙ = n²π²/2',
            'E₁ = 4.935,  E₂ = 19.74;  at h = 0.1 expect E₁ ≈ 4.89',
          ],
        },
      },
      { say: "In the box the test is different: you want ψ to reach zero exactly at the wall. Bisect on the sign of ψ at x = 1, the same way as before." },
      {
        solve: {
          title: 'The third level of the box',
          prompt: 'With ħ = m = 1 and a box of width 1, Eₙ = n²π²/2. What is E₃, the target for your solver\'s third level?',
          answer: 44.41,
          tolerance: 0.05,
          hints: [
            'n² = 9, and π² = 9.870.',
            '9 × 9.870 / 2 = ?',
          ],
          solution: 'E₃ = 9 × π² / 2 = 9 × 9.870 / 2 = 44.41.',
          after: 'At h = 0.1 your sheet gives about 41.2, 7% low: a state with more wiggles needs a finer step. At h = 0.025 it reaches 44.2.',
        },
      },
      { pause: 'Any questions so far? Ask if one of the three tests fails for you. A failed test is useful: it points at the bug.' },
      { say: "Now improve. Write down any problem the tests found and what you changed. A list of fixes convinces a reader more than a perfect result does." },
      {
        say: "Here are improvements worth making. Each one makes the sheet easier for someone else to use and to trust.",
        board: {
          title: 'Improvements worth making',
          lines: [
            'A cell that reads the tail: =IF(C55>0,"up","down")',
            'A table of h against error, to show convergence',
            'ψ and the exact e^(−x²/2) on one chart',
            'Labels and units on every column',
          ],
        },
      },
      { say: "For the exact curve to match, scale ψ so both start at 1. Then any gap between them is your solver's real error, in plain sight." },
      {
        check: {
          ask: 'Why test the solver on systems with known answers before using it on a new potential?',
          replies: ['To make the chart look better', 'Because a hidden bug gives wrong numbers that look just as believable', 'Known systems are faster to run', 'There is no reason'],
          right: 1,
          why: 'A wrong solver still prints numbers. Only a test against a known answer shows whether they are right, so you trust it where no answer is known.',
        },
      },
      { say: "Keep the old versions. Save a copy before each fix, so you can always go back to the last sheet that worked." },
      { say: "Once it passes three tests, it has earned trust. Then try a shape with no simple exact answer, such as V = x⁴, and believe what it tells you." },
      {
        note: {
          prompt: 'Write what each of your three tests showed, and one thing you changed because of them.',
          example: 'E₀ was off by 0.06%. Halving h cut the error by four. The box gave 4.89, then 4.92 at half the step. I fixed a missing dollar sign.',
        },
      },
    ],
    recap: [
      'Test a solver three ways: against exact answers, by halving the step, and on a second system.',
      'This step rule\'s error shrinks as h²: 0.00031 at h = 0.1 becomes 0.00008 at h = 0.05.',
      'The box from 0 to 1 has Eₙ = n²π²/2 in these units: 4.935, 19.74 and 44.41.',
      'Log each problem and fix; labels, a convergence table and an exact curve make the sheet trustworthy.',
    ],
    words: [
      { term: 'convergence', means: 'a numerical answer approaching the true one as the step gets smaller' },
      { term: 'order of accuracy', means: 'how fast the error shrinks with the step; here as h², second order' },
      { term: 'validation', means: 'testing a model against known results before relying on it' },
      { term: 'boundary condition', means: 'a requirement at the edge, such as ψ = 0 at a hard wall' },
    ],
    homework: {
      deed: 'Run all three tests on your solver and log the results and fixes',
      how: '1. Fill in your E₀ and E₁ errors at h = 0.1.\n2. Make a tab with h = 0.05 and rows out to x = 5. Check the error drops about fourfold.\n3. Make a box tab and find E₁ (exact 4.935; about 4.89 at h = 0.1).\n4. Add a short table of tests, results and fixes. Save the file. About 45 minutes.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'phys302-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Write a one-page report with results, errors and limits',
      'Improve a result by extrapolation and say how far to trust it',
      'Describe the project on a résumé and in an interview, and plan what to learn next',
    ],
    steps: [
      {
        say: "Last lesson. Today you turn a working spreadsheet into something another person can read in two minutes and trust.",
        board: {
          title: 'Your Project: Finish and Show',
          lines: [
            'A one-page report with one chart',
            'A sharper answer from what you have',
            'A résumé line and an interview answer',
            'What to learn next',
          ],
        },
      },
      {
        say: "The report is one page. A reader should see the question, the method, the results with their errors, and the limits.",
        board: {
          title: 'The one-page report',
          lines: [
            'Question and method, in two sentences',
            'Results: E₀, E₁ and the box E₁, each with its error',
            'One chart: ψ₀ with the exact curve',
            'Convergence: error against h, the 4× drop',
            'Limits: what it cannot do yet',
          ],
        },
      },
      { say: "Numbers need errors beside them. 0.4997 alone says little. 0.4997, error 0.06% at h = 0.1, says you know what you measured." },
      {
        check: {
          ask: 'Which line belongs in the report\'s results?',
          replies: ['E₀ = 0.4997', 'E₀ = 0.4997 (exact 0.5; error 0.06% at h = 0.1)', 'E₀ is about right', 'E₀ = 0.499687304352'],
          right: 1,
          why: 'It gives the value, what it was tested against, the error and the setting. Twelve digits claim far more accuracy than the solver has.',
        },
      },
      { say: "Here is a trick professionals use. Because the error goes as h², two answers at h and h/2 can be combined to cancel most of it." },
      {
        solve: {
          title: 'Richardson extrapolation',
          prompt: 'Your solver gives E₀ = 0.49969 at h = 0.1 and 0.49992 at h = 0.05. Since the error goes as h², a better value is E(h/2) + (E(h/2) − E(h)) / 3. What is it?',
          answer: 0.5,
          tolerance: 0.00002,
          hints: [
            'E(h/2) − E(h) = 0.49992 − 0.49969 = 0.00023.',
            'Divide by 3 (0.0000767) and add to 0.49992.',
          ],
          solution: 'The difference is 0.00023. A third of it is 0.0000767. 0.49992 + 0.0000767 = 0.499997, which is 0.5 to five places.',
          after: 'Two rough answers made one sharp one. That is Richardson extrapolation, used in real numerical work.',
        },
      },
      { say: "Put that in the report too, with one honest line: the extrapolation assumes the error goes as h², which your test two showed." },
      { pause: 'Any questions so far? Ask about the report now. The next part is about telling people what you did.' },
      {
        say: "Now name the work the way an employer reads it: what you built, how you tested it, and the result, in one line.",
        board: {
          title: 'Naming it',
          lines: [
            'Résumé: Built a numerical Schrödinger solver;',
            '  matched exact energies to 0.1% and verified h² error',
            'Portfolio: the sheet, the report, the chart',
            'Interview: problem, method, test, result, next step',
          ],
        },
      },
      { say: "Be honest about scope. It is a spreadsheet solver for one dimension, not a research code, and saying so earns more trust than overselling." },
      { say: "In an interview, tell it as a story in under a minute. The test you ran matters more to an employer than the physics itself." },
      {
        code: {
          title: 'A project summary for your portfolio',
          kind: 'write',
          prompt: 'Write a portfolio summary of 60 to 130 words: what you built, how you tested it, the result with its error, and what you would do next.',
          starter: 'I made a spreadsheet.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Names the Schrödinger equation', uses: 'Schr[öo]e?dinger', flags: 'i' },
            { name: 'Gives an error or a percent', uses: '(%|percent|error)', flags: 'i' },
            { name: 'Mentions a test or convergence', uses: '(test|converg|exact)', flags: 'i' },
            { name: 'Says what is next', uses: '(next|plan to|will)', flags: 'i' },
          ],
          hints: [
            'One sentence each: what you built, the tests you ran, the result with its error.',
            'End with a next step, such as the same solver in Python, or a potential with no exact answer.',
          ],
          solution: 'I built a numerical solver for the Schrödinger equation in a free spreadsheet, using the shooting method and bisection. I tested it against the harmonic oscillator, where the exact energies are known, and against a particle in a box. It found the ground-state energy within 0.06% at a step of 0.1, and the error fell fourfold when I halved the step, as theory predicts. Extrapolation brought it to 0.5 to five places. Next, I will rewrite it in Python and use it on a potential with no exact answer.',
          review: 'The professor looks for what was built, how it was tested, a result with its error, and a concrete next step, in plain words.',
          after: 'That paragraph is ready for a portfolio page or a cover letter. It shows you can build a model and test it.',
        },
      },
      {
        say: "What to learn next depends on where you want to go. Here are good, real next steps, most of them free.",
        board: {
          title: 'What to learn next',
          lines: [
            'Python with NumPy and SciPy: the same solver, faster',
            'Griffiths and Schroeter, Introduction to Quantum Mechanics',
            'MIT OpenCourseWare 8.04 and 8.05, free online',
            'Qiskit for qubits; solid state physics for chips',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks how you knew your solver was right. Which answer is strongest?',
          replies: ['I checked the formulas carefully', 'It matched exact energies to 0.06%, and the error fell fourfold when I halved the step', 'The chart looked smooth', 'A friend said it looked right'],
          right: 1,
          why: 'It names tests against known answers and a convergence check, with numbers. That is evidence, and evidence is what an interviewer listens for.',
        },
      },
      { say: "If you go on to Python, the same method is about twenty lines with NumPy. Your spreadsheet becomes the check for your new code." },
      { say: "Share the work too. Export the report as a PDF and put it with the sheet in a portfolio folder, or on a public page if you have one." },
      {
        explain: {
          ask: 'Explain your project to someone who is not a physicist, in a few sentences.',
          look: ['energy', 'spreadsheet', 'test', 'error'],
          model: 'I built a spreadsheet that finds the allowed energies of a tiny particle in a trap. I tested it on cases where the answer is known, and it was right to better than a tenth of a percent. Now I can trust it on new cases.',
        },
      },
      { say: "You came in with an equation on a board. You leave with a solver you built and tested yourself. That is how physicists actually work. Well done." },
    ],
    recap: [
      'A one-page report gives question, method, results with errors, one chart, convergence and limits.',
      'With an h² error, E(h/2) + (E(h/2) − E(h))/3 cancels most of it: 0.49969 and 0.49992 give 0.50000.',
      'Name the project by what you built, how you tested it and the result; tell it in under a minute.',
      'Next: Python with NumPy, Griffiths and Schroeter, MIT OpenCourseWare 8.04, and Qiskit.',
    ],
    words: [
      { term: 'Richardson extrapolation', means: 'combining answers at two step sizes to cancel the leading error' },
      { term: 'portfolio', means: 'a collection of finished work you can show to an employer or school' },
      { term: 'limitation', means: 'what a method or result cannot do, stated plainly in a report' },
      { term: 'reproducible', means: 'able to be run again by someone else with the same result' },
    ],
    homework: {
      deed: 'Finish the one-page report and share the project',
      how: '1. Write the one-page report: question, method, results with errors, one chart, convergence and limits.\n2. Add your résumé line and the portfolio paragraph from class.\n3. Export the report as a PDF and put it in one folder with the sheet.\n4. Send it to one person, or post it, and ask one question about it. About 45 minutes.',
      link: 'https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A wave function has magnitude 3 at point A and 1 at point B. How much more likely is the particle to be found near A than near B?',
    replies: ['3 times', '9 times', '6 times', '1.7 times'],
    right: 1,
    why: 'The probability density is |ψ|², so the ratio is 3² to 1², which is 9 to 1.',
  },
  {
    ask: 'With x in nm, ψ = A for 0 < x < 2 and zero elsewhere. Which A normalizes it?',
    replies: ['0.707 nm^(−1/2)', '0.5 nm^(−1/2)', '2 nm^(−1/2)', '1 nm^(−1/2)'],
    right: 0,
    why: '∫|ψ|² dx = A² × 2 = 1, so A² = 1/2 and A = 0.707. The most common slip is to take A = 1/2.',
  },
  {
    ask: 'A particle is in a stationary state ψ(x)e^(−iEt/ħ). How does its probability density |ψ|² behave as time passes?',
    replies: ['It oscillates at E/ħ', 'It spreads out steadily', 'It does not change', 'It shrinks to zero'],
    right: 2,
    why: 'The time factor has magnitude 1, so it drops out of |ψ|². That is why a state of definite energy is called stationary.',
  },
  {
    ask: 'An electron in a 1 nm box has ground energy 0.376 eV. What is the ground energy of the same electron in a 2 nm box?',
    replies: ['0.752 eV', '0.188 eV', '1.504 eV', '0.094 eV'],
    right: 3,
    why: 'E₁ goes as 1/L². Doubling the width divides the energy by 4: 0.376 / 4 = 0.094 eV.',
  },
  {
    ask: 'A particle in a box has E₁ = 3 eV. What is the energy of the n = 4 state?',
    replies: ['48 eV', '12 eV', '24 eV', '9 eV'],
    right: 0,
    why: 'Eₙ = n²E₁, so E₄ = 16 × 3 = 48 eV. Multiplying by n would give 12 eV, a common slip.',
  },
  {
    ask: 'A harmonic oscillator has ħω = 0.20 eV. What is its ground-state energy?',
    replies: ['0', '0.20 eV', '0.10 eV', '0.40 eV'],
    right: 2,
    why: 'E₀ = ħω/2 = 0.10 eV. The ground state is never at zero energy: zero-point energy.',
  },
  {
    ask: 'A state is (1/2)φ₁ + (√3/2)φ₂, with φ₁ and φ₂ eigenstates of some observable. What is the probability of the second outcome?',
    replies: ['0.87', '0.50', '0.25', '0.75'],
    right: 3,
    why: 'P₂ = |√3/2|² = 3/4 = 0.75. 0.87 is the amplitude, not the probability; the two probabilities, 0.25 and 0.75, sum to 1.',
  },
  {
    ask: 'An electron is first confined to a width Δx, then squeezed to Δx/3. What does the uncertainty principle say about its minimum Δp?',
    replies: ['It falls to a third', 'It rises to three times', 'It stays the same', 'It rises to nine times'],
    right: 1,
    why: 'Δp ≥ ħ/(2Δx). With Δx divided by 3, the minimum Δp is multiplied by 3.',
  },
  {
    ask: 'A hydrogen atom falls from n = 3 to n = 1. What is the photon energy, using Eₙ = −13.6 eV/n²?',
    replies: ['12.1 eV', '1.89 eV', '10.2 eV', '13.6 eV'],
    right: 0,
    why: '13.6 × (1 − 1/9) = 13.6 × 8/9 = 12.1 eV, an ultraviolet photon. 10.2 eV is the n = 2 to 1 drop.',
  },
  {
    ask: 'Silver atoms are sorted into spin-up along z, then sent through a magnet along x, and the right-hand beam goes into a z magnet. What comes out?',
    replies: ['All up', 'All down', 'Half up and half down', 'No atoms emerge'],
    right: 2,
    why: 'The x measurement erased the z information. The spin is in a state with equal probability of up and down along z.',
  },
  {
    ask: 'An electron tunnels through a thick barrier with T ≈ 1 × 10⁻⁴, using T ≈ e^(−2κL). The barrier is made twice as thick. About what is T now?',
    replies: ['1 × 10⁻⁸', '5 × 10⁻⁵', '2.5 × 10⁻⁵', '2 × 10⁻⁴'],
    right: 0,
    why: 'Thickness sits in the exponent, so doubling L squares T: (10⁻⁴)² = 10⁻⁸. Halving or quartering would be the slip of treating it as linear.',
  },
  {
    ask: 'A state gives energy E₁ with probability 1/2 and 9E₁ with probability 1/2. What is the spread ΔE = √(⟨E²⟩ − ⟨E⟩²)?',
    replies: ['0', '4E₁', '5E₁', '8E₁'],
    right: 1,
    why: '⟨E⟩ = 5E₁ and ⟨E²⟩ = 41E₁², so ΔE = √(41 − 25) = 4E₁: half the gap between two equally likely outcomes.',
  },
  {
    ask: 'A spin is in the state (3/5, 4/5). You measure it along x, where P(+x) = |ψ₁ + ψ₂|²/2. What is the probability of +ħ/2?',
    replies: ['0.36', '0.50', '0.98', '1.40'],
    right: 2,
    why: '(3/5 + 4/5)²/2 = (49/25)/2 = 0.98. 1.40 forgets to square and halve, and a probability can never exceed 1.',
  },
  {
    ask: 'Protons resonate at 42.58 MHz per tesla. At what frequency does a 1.5 T MRI scanner work?',
    replies: ['28.4 MHz', '42.6 MHz', '127.7 MHz', '63.9 MHz'],
    right: 3,
    why: '42.58 × 1.5 = 63.9 MHz. A 3 T scanner works at twice that, 127.7 MHz, so coils are built for one field strength.',
  },
  {
    ask: 'A patient\'s implant is labeled MR Conditional for 1.5 T only, and the 3 T scanner is free sooner. What is the right action?',
    replies: ['Scan on the 1.5 T under the implant\'s listed conditions', 'Scan on the 3 T at reduced power', 'Scan on the 3 T if the patient consents', 'Cancel MRI for this patient for good'],
    right: 0,
    why: 'MR Conditional means safe only under the listed conditions, which include the field strength. The MR safety team schedules the 1.5 T and follows the label.',
  },
  {
    ask: 'A display maker wants its quantum dots to glow bluer. What should it change?',
    replies: ['Make the dots larger', 'Make the dots smaller', 'Shine brighter light on them', 'Pack more dots per square inch'],
    right: 1,
    why: 'Confinement energy grows as 1/L², so smaller dots emit higher-energy, bluer light. Size is the color knob.',
  },
  {
    ask: 'In a tunneling microscope with κ ≈ 10.9 nm⁻¹, the tip pulls back 0.1 nm. About what happens to the tunneling current?',
    replies: ['It falls by about 10%', 'It doubles', 'It falls to about 11% of its value', 'It does not change'],
    right: 2,
    why: 'The factor is e^(−2 × 10.9 × 0.1) = e^(−2.17) ≈ 0.11. That steep drop with distance is why an STM resolves single atoms.',
  },
  {
    ask: 'A circuit should give 1 with p = 0.25. Over 1000 shots, σ = √(Np(1 − p)) ≈ 13.7. The hardware gives 259 ones. What is the fair reading?',
    replies: ['A clear hardware error', 'The simulation must be wrong', 'The qubit is broken', 'Consistent with shot noise: 9 is under 1σ'],
    right: 3,
    why: '259 − 250 = 9, less than one σ. Shot noise alone does that often, so there is no evidence of an error. A gap of 2σ or more would call for checks.',
  },
  {
    ask: 'In your shooting solver for the ground state, the tail of ψ runs off to large positive values. What does that tell you about your guess of E?',
    replies: ['It is too low', 'It is too high', 'It is exactly right', 'The step size is wrong'],
    right: 0,
    why: 'Too little energy gives too little curvature back toward zero, so ψ runs upward. Too much makes it cross zero and dive. The true E sits between.',
  },
  {
    ask: 'Your solver\'s error shrinks as h². At h = 0.1 the error is 0.0004. What do you expect at h = 0.05?',
    replies: ['0.0002', '0.0001', '0.0004', '0.00005'],
    right: 1,
    why: 'Halving h multiplies h² by 1/4, so the error should fall to 0.0001. Seeing that fourfold drop is a strong test that the solver works.',
  },
];
