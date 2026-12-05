// PHYS 302 — Quantum Mechanics. Professor Davit Mkrtchyan, the Tower Room, in
// the Hall of Mathematics & Physics. Four lessons and the final test; the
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
];
