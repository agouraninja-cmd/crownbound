// EP 302 — Mathematical Methods in Physics. Professor Ravi Anantharam, the Prism Room (the Beacon
// Hall, Ironhold). Fourier series and transforms; the heat and wave equations by separation of
// variables; complex numbers, phasors, poles and residues; special functions (Bessel, Legendre,
// gamma) and numerical methods (Euler, Runge–Kutta, Newton) with their errors. Calculus III and
// differential equations are assumed. Its stations: 0 the demonstration table, 1 the optical
// table, 2 the laser bench. The shape of a lesson is in ./index.js.

const PAUSE = "Any questions so far? Ask me anything. Hold V to talk, or type it.";

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: "ep302-1",
    title: "Fourier series and transforms",
    minutes: 14,
    goals: [
      "Write a periodic signal as a sum of sines and cosines",
      "Use symmetry, Parseval's theorem and the Gibbs overshoot",
      "Explain why a narrow slit makes a wide diffraction pattern",
    ],
    steps: [
      {
        say: "Welcome to Mathematical Methods. We start with a great trick in physics: any signal is a sum of pure waves. Finding the sum is Fourier analysis.",
        board: {
          title: "EP 302 · Lesson 1: Fourier analysis",
          lines: [
            "A periodic signal as a sum of sines",
            "Finding the coefficients",
            "The square wave, Gibbs and Parseval",
            "Transforms: narrow in x, wide in k",
          ],
        },
      },
      { say: "Your ear does this already. A violin and a flute play the same note, yet sound different. They differ mostly in the recipe of harmonics mixed into it." },
      {
        say: "Here is the claim, for a signal with period 2π. Add a constant, then a sine and a cosine at each whole-number frequency, with the right weights.",
        board: {
          title: "Fourier series (period 2π)",
          lines: [
            "f(x) = a₀/2 + Σ [ aₙ cos(nx) + bₙ sin(nx) ],  n = 1, 2, 3…",
            "aₙ = (1/π) ∫ f(x) cos(nx) dx   over one period",
            "bₙ = (1/π) ∫ f(x) sin(nx) dx   over one period",
            "Even f: only cosines. Odd f: only sines.",
          ],
        },
      },
      { say: "Why so clean? Orthogonality: sin(mx) sin(nx) integrates to zero over a period unless m = n. Multiply f by sin(nx), integrate, and only bₙ survives." },
      {
        say: "Take a square wave: +1 on (0, π) and −1 on (−π, 0). It is odd, so only sines appear. The integral gives bₙ = 4/(nπ) for odd n and zero for even n.",
        board: {
          title: "The square wave",
          lines: [
            "f = +1 (0 < x < π),  −1 (−π < x < 0)",
            "bₙ = (2/π) ∫₀^π sin(nx) dx = 2(1 − cos nπ)/(nπ)",
            "f(x) = (4/π) [ sin x + sin(3x)/3 + sin(5x)/5 + … ]",
            "Only odd harmonics, falling like 1/n",
          ],
        },
      },
      {
        check: {
          ask: "The function f(x) = x on (−π, π) is repeated every 2π. Which terms does its Fourier series contain?",
          replies: ["Only cosines", "Both, equally", "Only sines, since f is odd", "Only a constant"],
          right: 2,
          why: "f(−x) = −f(x), so f is odd. For an odd function the cosine integrals vanish by symmetry, and only sines remain: x = 2[sin x − sin(2x)/2 + sin(3x)/3 − …].",
        },
      },
      { say: "Add terms and watch. One term is a rounded wave. Ten give nearly flat tops. Near the jump the sum always overshoots by about 9 percent of the jump." },
      { say: "That is the Gibbs phenomenon. For our wave the jump is 2, so the peak sits near 1.18. More terms squeeze the overshoot thinner, but never lower." },
      {
        check: {
          ask: "You add 100 terms of the square wave's series. What is the highest value the sum reaches near the jump?",
          replies: ["About 1.18, the same overshoot", "Exactly 1.00", "About 1.01", "Above 2"],
          right: 0,
          why: "The overshoot of about 9% of the jump never goes away: it only gets narrower. The peak stays near 1.179. That is the Gibbs phenomenon.",
        },
      },
      {
        say: "Parseval's theorem says the power in a signal equals the sum of the power in each harmonic. Your mean-square signal splits into frequencies.",
        board: {
          title: "Parseval's theorem",
          lines: [
            "mean of f² = (a₀/2)² + ½ Σ (aₙ² + bₙ²)",
            "Square wave: mean f² = 1",
            "First harmonic: ½ (4/π)² = 8/π² = 0.811",
            "So 81% of the power is in the fundamental",
          ],
        },
      },
      {
        solve: {
          title: "Power in the fundamental",
          prompt: "A ±1 square wave has mean-square value 1. Its fundamental is (4/π) sin x. Using Parseval, what percent of the wave's power is in that fundamental?",
          answer: 81,
          tolerance: 0.3,
          unit: "%",
          hints: [
            "The mean of (4/π)² sin²x over a period is ½ (4/π)², since sin² averages ½.",
            "½ × (4/π)² = 8/π² = 0.811. Divide by the total power, 1.",
          ],
          solution: "Power in the fundamental = ½ (4/π)² = 8/π² = 0.811. The total mean square is 1, so 81.1% of the power sits in the fundamental. The 3rd harmonic carries 9%, the 5th 3%, and so on.",
          after: "Most of a square wave is its fundamental. That is why a filter that keeps only the fundamental still passes a good copy of its pitch.",
        },
      },
      { say: "Most real signals are not periodic. Let the period grow forever and the sum over n becomes an integral over all frequencies k: the Fourier transform." },
      {
        say: "Take a single flat pulse, width a. Its transform is a sinc function. Look at the width: the narrower the pulse in x, the wider its spectrum in k.",
        board: {
          title: "Fourier transform pair",
          lines: [
            "F(k) = ∫ f(x) e^(−ikx) dx",
            "Pulse of width a:  F(k) = a sin(ka/2) / (ka/2)",
            "First zero at k = 2π/a",
            "Narrow in x  ⇔  wide in k",
          ],
        },
      },
      {
        lab: {
          title: "A laser through a slit",
          at: 2,
          intro: "Come to the laser bench. Priya has a red 650 nm laser, a slit of adjustable width, and a screen 2.0 meters away. Goggles first.",
          steps: [
            { do: "Put on the 650 nm goggles and open the shutter", see: "Priya checks the interlock. A narrow red beam crosses the bench to the slit. You never look straight into the beam." },
            { do: "Set the slit to 0.10 mm and look at the screen", see: "A bright central band flanked by fainter bands with dark gaps between them. The central band is twice as wide as each side band." },
            {
              do: "Narrow the slit to 0.05 mm",
              ask: "What happens to the pattern?",
              replies: ["It spreads to twice the width", "It shrinks to half the width", "It stays the same size"],
              right: 0,
              why: "The slit is a pulse of width a, and its spectrum has zeros at k = 2π/a. Halve a and the whole pattern spreads twice as wide. Narrow in x means wide in k.",
            },
            {
              do: "Predict the first dark gap at a = 0.10 mm",
              ask: "The first zeros fall at y = λL/a. With λ = 650 nm and L = 2.0 m, where is the first dark gap?",
              replies: ["About 13 mm from center", "About 1.3 mm from center", "About 130 mm from center"],
              right: 0,
              why: "y = (650e-9)(2.0) / (1.0e-4) = 0.013 m = 13 mm. The far-field amplitude is the slit's Fourier transform, with k = 2π sin θ/λ. The sinc's zero is the dark gap.",
            },
          ],
          record: "In your own words: what does the slit's width do to the width of the pattern, and why?",
          after: "The screen shows the squared transform of the slit. Diffraction is Fourier analysis done by nature.",
        },
      },
      {
        solve: {
          title: "A green laser and a thin slit",
          prompt: "A 532 nm green laser shines through a slit 0.050 mm wide onto a screen 1.5 m away. Using y = λL/a, how far from the center is the first dark gap, in millimeters?",
          answer: 16,
          tolerance: 0.2,
          unit: "mm",
          hints: [
            "Put every length in meters: λ = 532 × 10⁻⁹ m, a = 5.0 × 10⁻⁵ m, L = 1.5 m.",
            "y = 532e-9 × 1.5 / 5.0e-5 = 0.01596 m.",
          ],
          solution: "y = λL/a = (532e-9)(1.5) / (5.0e-5) = 0.01596 m = 16 mm. The small-angle form is accurate because 16 mm out of 1.5 m is under 1 degree.",
          after: "A half-width of 16 mm from a 0.05 mm slit. A thinner slit would spread it further.",
        },
      },
      { say: "A practical fact: to keep a frequency f in sampled data, sample more than twice as fast. Slower, and f folds back as a false lower one: aliasing." },
      {
        explain: {
          ask: "In your own words: why does squeezing a signal in space or time spread out its spectrum? Use the slit as your example.",
          look: ["narrow", "wide", "transform", "slit", "frequency"],
          model: "A pulse of width a has a spectrum with zeros at k = 2π/a. Make a smaller and the spectrum widens. A narrow slit sends light out over wider angles, so the pattern grows.",
        },
      },
      { pause: PAUSE },
      { say: "Next we use these waves to solve equations. Heat and vibration both break into the modes you just met." },
    ],
    recap: [
      "A periodic signal is a sum of sines and cosines. The coefficients come from orthogonality, and odd signals need only sines, even only cosines.",
      "The square wave is (4/π)[sin x + sin 3x/3 + …]. Near its jump the sum overshoots about 9% of the jump, however many terms you add.",
      "Parseval's theorem splits a signal's power among its harmonics. For the square wave, 8/π², about 81%, sits in the fundamental.",
      "A pulse of width a has transform zeros at k = 2π/a. Narrow in x is wide in k, which is why a narrow slit spreads light.",
    ],
    words: [
      { term: "Fourier series", means: "a periodic function written as a sum of sines and cosines" },
      { term: "orthogonality", means: "different sines and cosines integrate to zero against each other" },
      { term: "Gibbs phenomenon", means: "the roughly 9% overshoot at a jump, however many terms are used" },
      { term: "Parseval's theorem", means: "a signal's power equals the sum of the power in its harmonics" },
      { term: "Fourier transform", means: "the spectrum of a non-periodic signal: F(k) = ∫ f(x) e^(−ikx) dx" },
      { term: "aliasing", means: "a frequency above half the sampling rate appearing as a false lower one" },
    ],
    homework: {
      deed: "Sum a square wave's harmonics in a spreadsheet",
      how: "Open a free spreadsheet. Make a column of x values from 0 to 2π in steps of 0.05. In the next columns compute (4/π) sin x, then add (4/(3π)) sin 3x, then (4/(5π)) sin 5x, and so on up to (4/(15π)) sin 15x, eight terms in all. Plot the sum for 1, 3 and 8 terms. Write two sentences on what the flat tops and the peaks near the jump look like.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: "ep302-2",
    title: "Partial differential equations: heat and waves",
    minutes: 14,
    goals: [
      "Solve the heat equation on a rod by separation of variables",
      "Find the vibration modes and pitches of a string",
      "Say why heat modes decay while wave modes ring",
    ],
    steps: [
      {
        say: "A law about change in both space and time is a partial differential equation. Two of them cover an astonishing amount of physics: heat and waves.",
        board: {
          title: "EP 302 · Lesson 2: Heat and waves",
          lines: [
            "The heat and wave equations",
            "Separation of variables",
            "Modes: sines in space",
            "Decay for heat, oscillation for waves",
          ],
        },
      },
      {
        say: "Compare them. In both, the curvature of the shape around a point drives it. For heat, curvature sets the rate of change. For a wave, the acceleration.",
        board: {
          title: "Two equations",
          lines: [
            "Heat:  ∂u/∂t = α ∂²u/∂x²      α in m²/s",
            "Wave:  ∂²u/∂t² = c² ∂²u/∂x²   c in m/s",
            "Heat: a bump spreads and flattens",
            "Wave: a bump moves, or rings back and forth",
          ],
        },
      },
      { say: "To solve them, guess a product: u = X(x) T(t). Put it into the heat equation and divide by XT. One side depends on x only, the other on t only." },
      { say: "A function of x alone can equal a function of t alone only if both are constant. Call that constant −λ. One hard equation becomes two easy ones." },
      {
        say: "Take a rod of length L with both ends held at zero. The shape equation has sine solutions that fit the ends. The time part is a decaying exponential.",
        board: {
          title: "Heat in a rod, ends at u = 0",
          lines: [
            "X'' = −λX, X(0) = X(L) = 0  →  Xₙ = sin(nπx/L)",
            "λₙ = (nπ/L)²",
            "T' = −αλT  →  Tₙ = e^(−α(nπ/L)² t)",
            "u(x,t) = Σ bₙ sin(nπx/L) e^(−α(nπ/L)² t)",
          ],
        },
      },
      { say: "The bₙ are the Fourier sine coefficients of the starting shape. Break the start into modes, let each decay at its own rate, and add them back." },
      {
        check: {
          ask: "In a heated rod, mode n decays as e^(−α(nπ/L)² t). Compared with the n = 1 mode, how fast does the n = 3 mode decay?",
          replies: ["3 times as fast", "27 times as fast", "9 times as fast", "At the same rate"],
          right: 2,
          why: "The rate goes as n², and 3² = 9. Sharp wiggles die fast. After a short time only the smooth n = 1 half-sine is left, whatever shape you started with.",
        },
      },
      { say: "A caution: the answer depends on the ends. Ends held at zero fit sines. Insulated ends would need cosines, and a constant mode would never decay." },
      {
        solve: {
          title: "How long a copper rod takes to cool",
          prompt: "A copper rod 0.50 m long has both ends held at 0 °C. Its thermal diffusivity is α = 1.11 × 10⁻⁴ m²/s. The slowest mode decays with time constant τ = L²/(απ²). Find τ.",
          answer: 228,
          tolerance: 3,
          unit: "s",
          hints: [
            "L² = 0.25 m². απ² = 1.11e-4 × 9.870.",
            "τ = 0.25 / 1.096 × 10⁻³ = 228 s.",
          ],
          solution: "τ = L²/(απ²) = 0.25 / (1.11e-4 × 9.870) = 0.25 / 1.0956e-3 = 228 s, about 3.8 minutes. A rod twice as long takes four times as long, because τ goes as L².",
          after: "Heat flow is slow: time grows as the square of the distance. That is why a thick wall keeps a house steady for hours.",
        },
      },
      {
        say: "The same method solves a string held at both ends. The time part now oscillates instead of decaying, since the wave equation has two time derivatives.",
        board: {
          title: "A string of length L, ends fixed",
          lines: [
            "c = √(T/μ)   (tension over mass per length)",
            "uₙ = sin(nπx/L) cos(nπct/L)",
            "fₙ = n c / (2L)",
            "f₁ is the pitch; 2f₁, 3f₁… are the overtones",
          ],
        },
      },
      { say: "Heat modes decay: the rod forgets its start. Wave modes ring: a string keeps the memory of how it was plucked, until friction slowly takes it away." },
      { say: "Not every wave stands still. On a long string a pulse runs away, and d'Alembert showed any such motion is a right mover plus a left mover." },
      {
        lab: {
          title: "Standing waves on a string",
          at: 0,
          intro: "Come to the demonstration table. Ellis has a 1.20 m string, fixed at one end and shaken at the other by a variable-frequency driver.",
          steps: [
            { do: "Sweep the driver slowly upward from 5 Hz", see: "Mostly the string just wobbles. Then at 25 Hz it suddenly swings in one big loop, fixed at both ends. This is the fundamental, n = 1." },
            { do: "Keep sweeping", see: "At 50 Hz the string splits into two loops with a still point in the middle. At 75 Hz it shows three loops. Each is a sine mode, sin(nπx/L)." },
            {
              do: "Predict the next resonance",
              ask: "The resonances are at 25, 50, 75 Hz. Where should the fourth appear?",
              replies: ["90 Hz", "100 Hz", "125 Hz"],
              right: 1,
              why: "fₙ = n f₁ = 4 × 25 = 100 Hz. The modes are equally spaced because c is the same for every wavelength. Dispersion would break that spacing.",
            },
            {
              do: "Make the tension four times larger",
              ask: "You quadruple the tension. Where does the first resonance move?",
              replies: ["12.5 Hz", "25 Hz, unchanged", "50 Hz"],
              right: 2,
              why: "c = √(T/μ), so 4× the tension doubles c, and f₁ = c/(2L) doubles to 50 Hz. This is how a guitarist tunes: tighten the string and the pitch rises.",
            },
          ],
          record: "In your own words: why do only certain frequencies make the string swing in a big, clear pattern?",
          after: "Boundary conditions pick the allowed modes. The same math gives the energy levels of a quantum particle in a box.",
        },
      },
      {
        check: {
          ask: "A wave pulse is described by u(x, t) = f(x − 3t), with x in meters and t in seconds. What does the pulse do?",
          replies: ["It moves in +x at 3 m/s", "It moves in −x at 3 m/s", "It moves in +x at 1/3 m/s", "It stays put and grows"],
          right: 0,
          why: "The shape f is the same wherever x − 3t is the same, so a feature at x₀ at t = 0 is at x₀ + 3t later. d'Alembert's solution is f(x − ct) + g(x + ct), a right mover plus a left mover.",
        },
      },
      { say: "Where you pluck sets the mix. Pluck at a fraction p along the string and mode n gets weight about sin(nπp)/n². Pluck the middle and even modes vanish." },
      {
        solve: {
          title: "Wave speed on a guitar string",
          prompt: "A guitar string 0.65 m long, fixed at both ends, vibrates in its fundamental at 110 Hz. Using f₁ = c/(2L), what is the wave speed c on the string?",
          answer: 143,
          tolerance: 1,
          unit: "m/s",
          hints: [
            "Rearrange f₁ = c/(2L) to c = 2 L f₁.",
            "c = 2 × 0.65 × 110 = 143 m/s.",
          ],
          solution: "c = 2 L f₁ = 2 × 0.65 m × 110 Hz = 143 m/s. The third harmonic would sound at 3 × 110 = 330 Hz, since fₙ = n f₁ on an ideal string.",
          after: "Waves on the string move at 143 m/s, well under half the speed of sound in air. The air carries the pitch to your ear.",
        },
      },
      {
        note: {
          prompt: "Write the heat equation and the wave equation side by side, with one sentence on what each says and one on how its modes behave.",
          example: "Heat: u_t = α u_xx. Bumps flatten and every mode decays, faster for sharper wiggles.",
        },
      },
      { pause: PAUSE },
      { say: "Next we add imaginary numbers. They turn oscillations into algebra, and they let us do integrals that look impossible." },
    ],
    recap: [
      "The heat equation u_t = αu_xx and the wave equation u_tt = c²u_xx both yield to separation of variables: u = X(x)T(t).",
      "Fixed ends select sine modes sin(nπx/L). For heat each mode decays as e^(−α(nπ/L)²t), the sharpest fastest, with τ = L²/(απ²).",
      "A string's modes ring at fₙ = nc/(2L), with c = √(T/μ). Boundary conditions choose the allowed frequencies.",
      "The starting shape is broken into modes by a Fourier series. Where you pluck decides how much of each mode you hear.",
    ],
    words: [
      { term: "partial differential equation", means: "an equation with derivatives in more than one variable, such as x and t" },
      { term: "separation of variables", means: "guessing u = X(x)T(t) to split a PDE into ordinary equations" },
      { term: "boundary condition", means: "what is held fixed at the edges, such as u = 0 at the ends" },
      { term: "normal mode", means: "a pattern that keeps its shape while it decays or oscillates" },
      { term: "diffusivity", means: "α, how fast heat spreads, in m²/s" },
      { term: "fundamental", means: "the lowest mode of a string or pipe, f₁ = c/(2L)" },
    ],
    homework: {
      deed: "Find the modes of a string with a free tuner app",
      how: "Use a guitar, a ukulele or a rubber band stretched between two fixed points, and a free tuner or spectrum-analyzer app. Pluck the string, then lightly touch it at the middle and pluck again to bring out the second mode. Read the pitches. The second mode should be twice the first. Write one sentence on how your numbers compare with fₙ = n f₁.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: "ep302-3",
    title: "Complex numbers, poles and residues",
    minutes: 14,
    goals: [
      "Use phasors to turn an oscillator into algebra",
      "Read a resonance from the poles of a response",
      "Evaluate a real integral by residues",
    ],
    steps: [
      {
        say: "Imaginary numbers are among the most practical tools in physics. Today: an oscillator, then integrals that are very hard by real methods alone.",
        board: {
          title: "EP 302 · Lesson 3: Complex methods",
          lines: [
            "Euler's formula and phasors",
            "The driven oscillator in the complex plane",
            "Poles and residues",
            "Integrals by closing the contour",
          ],
        },
      },
      {
        say: "A complex number is a point in a plane. Euler's formula puts the unit circle on it. Multiplying by e^(iθ) rotates a point by θ, keeping its length.",
        board: {
          title: "Euler's formula",
          lines: [
            "e^(iθ) = cos θ + i sin θ",
            "z = x + iy = r e^(iθ),  r = |z|",
            "A spinning arrow's shadow is a cosine",
            "cos θ = Re e^(iθ)",
          ],
        },
      },
      { say: "That gives us phasors. A real oscillation A cos(ωt + φ) is the real part of a complex one. Differentiating the complex version just multiplies by iω." },
      {
        say: "Calculus turns into algebra. Push a mass on a spring, with friction, by a force F cos ωt. Try x = X e^(iωt) and cancel the e^(iωt).",
        board: {
          title: "The driven oscillator",
          lines: [
            "x'' + γx' + ω₀²x = F cos ωt",
            "(ω₀² − ω² + iγω) X = F",
            "X = F / (ω₀² − ω² + iγω)",
            "|X| = F / √((ω₀² − ω²)² + γ²ω²)",
          ],
        },
      },
      { say: "The size of X is the amplitude, and its angle is the lag behind the push. At ω = ω₀ the bracket is just iγω₀: amplitude F/(γω₀), lag 90 degrees." },
      {
        lab: {
          title: "A driven spring and mass",
          at: 0,
          intro: "Come to the demonstration table. Ellis has a mass on a spring with a small oil damper, driven by a motor whose speed you can set.",
          steps: [
            { do: "Drive it slowly, far below its natural frequency", see: "The mass moves up and down in step with the driver. The amplitude is small, about F/ω₀², just the spring stretching." },
            { do: "Raise the drive to the natural frequency", see: "The amplitude grows large. The mass reaches each peak a quarter-cycle after the driver does: a 90 degree lag. The damper soaks up the push." },
            { do: "Drive it far above the natural frequency", see: "The amplitude shrinks. The mass moves opposite to the driver: it is nearly 180 degrees out of phase, and it hardly moves, as the mass is too slow to follow." },
            {
              do: "Fit a weak damper in place of the oil one",
              ask: "With less damping (smaller γ), what happens to the resonance peak?",
              replies: ["Taller and narrower", "Shorter and wider", "It shifts to a much higher frequency"],
              right: 0,
              why: "The peak height is F/(γω₀), which grows when γ falls, and its width is about γ. A lightly damped oscillator is a sharp, tall resonance. That is a tuning fork against a mattress.",
            },
          ],
          record: "In your own words: what happened to the phase of the mass as you swept the driving frequency up through resonance?",
          after: "The lag swings from 0 to 90 to 180 degrees through resonance, exactly as the complex formula says.",
        },
      },
      {
        solve: {
          title: "Peak amplitude at resonance",
          prompt: "A driven oscillator has ω₀ = 10 rad/s and damping γ = 0.50 per second, and a force per mass of F = 1.0 m/s². At resonance |X| = F/(γω₀). Find the amplitude.",
          answer: 0.2,
          tolerance: 0.005,
          unit: "m",
          hints: [
            "At ω = ω₀ the (ω₀² − ω²) term is zero, leaving only γω₀.",
            "γω₀ = 0.50 × 10 = 5.0, so |X| = 1.0 / 5.0.",
          ],
          solution: "At ω = ω₀: |X| = F / (γω₀) = 1.0 / (0.50 × 10) = 0.20 m. Off resonance the same drive gives a much smaller swing: at ω = 5, |X| is only about 0.013 m.",
          after: "Twenty centimeters from a gentle push. Resonance multiplies the response by about ω₀/γ, here twenty times.",
        },
      },
      {
        say: "Now the poles. X(ω) blows up where its bottom is zero. Solving ω² − iγω − ω₀² = 0 gives two poles, each γ/2 above the real axis.",
        board: {
          title: "Poles of the response",
          lines: [
            "ω = ± √(ω₀² − γ²/4) + iγ/2",
            "Two poles, above the real ω axis",
            "Light damping: poles hug the real axis",
            "Near the real axis means a sharp resonance",
          ],
        },
      },
      { say: "Sharpness is measured by the quality factor, Q = ω₀/γ. A tuning fork has a Q in the thousands. A car's suspension is damped to a Q of one or two." },
      {
        check: {
          ask: "Damping on an oscillator is reduced. What happens to the poles of its response, and to the resonance?",
          replies: ["They move up; the resonance gets broader", "They move down toward the real axis; the resonance gets sharper", "They move sideways; the resonance shifts", "They stay put; only the height changes"],
          right: 1,
          why: "The poles sit at height γ/2 above the real axis. Less damping brings them closer to it, and the response near that frequency grows taller and narrower.",
        },
      },
      {
        say: "Poles also solve integrals. Around a closed loop, a function's integral is 2πi times the sum of the residues of the poles inside.",
        board: {
          title: "The residue theorem",
          lines: [
            "∮ f(z) dz = 2πi Σ Res f   (counterclockwise loop)",
            "Simple pole z₀:  Res = lim (z − z₀) f(z)",
            "If f = g/h:  Res = g(z₀) / h'(z₀)",
            "Only poles inside the loop count",
          ],
        },
      },
      {
        say: "Test it on ∫ dx/(1 + x²) over all x, which arctan says is π. Close with a huge half circle above: the arc adds zero, and only z = i is inside.",
        board: {
          title: "An integral by residues",
          lines: [
            "f(z) = 1/(1 + z²) = 1/((z − i)(z + i))",
            "Res at i = 1/(2i)",
            "∫ dx/(1 + x²) = 2πi × 1/(2i) = π",
            "In general ∫ dx/(x² + a²) = π/a",
          ],
        },
      },
      {
        check: {
          ask: "What is the residue of f(z) = 1/(z² + 9) at the pole z = 3i?",
          replies: ["1/6", "i/6", "−i/6", "6i"],
          right: 2,
          why: "With g = 1 and h = z² + 9, Res = 1/h'(3i) = 1/(2 · 3i) = 1/(6i) = −i/6. Multiplying by 2πi gives π/3, the integral of 1/(x² + 9).",
        },
      },
      { say: "Put a wave in the integral. Close above for e^(ikx), k > 0: the arc still vanishes, and ∫ cos(kx)/(x² + a²) dx = π e^(−ka)/a." },
      { say: "That is a Fourier transform. A Lorentzian line in frequency pairs with an exponential decay in time: a ring that dies away. Residues did it." },
      {
        solve: {
          title: "A Fourier integral by residues",
          prompt: "Use ∫ cos(kx)/(x² + a²) dx over all x = π e^(−ka)/a. For k = 3 and a = 1, what is the integral of cos(3x)/(x² + 1)? Give three decimals.",
          answer: 0.1564,
          tolerance: 0.0005,
          hints: [
            "Put k = 3 and a = 1 into π e^(−ka)/a: π e^(−3).",
            "e^(−3) = 0.04979, and π × 0.04979 = 0.1564.",
          ],
          solution: "The pole at z = i has residue e^(−ka)/(2ia), and 2πi × that is π e^(−ka)/a. With k = 3 and a = 1, π e⁻³ = 3.1416 × 0.049787 = 0.1564.",
          after: "Small, because cos(3x) oscillates and cancels most of 1/(x² + 1). The faster the wiggle, the smaller the answer.",
        },
      },
      {
        explain: {
          ask: "In your own words: what does it mean for a pole to sit close to the real axis, and what does that say about the oscillator?",
          look: ["pole", "resonance", "damping", "sharp", "axis"],
          model: "A pole at height γ/2 above the real axis means the response is large near that frequency. A pole close to the axis means light damping, so the resonance is tall and narrow.",
        },
      },
      { pause: PAUSE },
      { say: "Last lesson: the named functions that keep coming up, and how to compute when no formula exists." },
    ],
    recap: [
      "Euler's formula e^(iθ) = cos θ + i sin θ turns oscillations into phasors, and a derivative into multiplication by iω.",
      "A driven oscillator has X = F/(ω₀² − ω² + iγω). Its peak is F/(γω₀) and the phase lag passes through 90 degrees at resonance.",
      "The response's poles sit at ±√(ω₀² − γ²/4) + iγ/2. Light damping puts them near the real axis, giving a sharp resonance.",
      "The residue theorem gives ∮ f dz = 2πi Σ Res. It evaluates ∫ dx/(x² + a²) = π/a and ∫ cos(kx)/(x² + a²) dx = π e^(−ka)/a.",
    ],
    words: [
      { term: "phasor", means: "a complex number that stands for a sinusoid's amplitude and phase" },
      { term: "Euler's formula", means: "e^(iθ) = cos θ + i sin θ" },
      { term: "resonance", means: "a large response when the drive is near the natural frequency" },
      { term: "pole", means: "a point where a function blows up like 1/(z − z₀)" },
      { term: "residue", means: "the coefficient of 1/(z − z₀) near a pole" },
      { term: "contour integral", means: "an integral of a complex function along a path in the plane" },
    ],
    homework: {
      deed: "Plot an oscillator's resonance curve and phase",
      how: "In a spreadsheet, pick ω₀ = 10 and γ = 1. For ω from 0 to 20 in steps of 0.1, compute |X| = 1/√((ω₀² − ω²)² + (γω)²) and the phase lag. In Excel or Google Sheets the lag is ATAN2(ω₀² − ω², γω), with the x part first. Plot both. Then change γ to 0.3 and plot again. Write two sentences on what changed in the height and width of the peak.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: "ep302-4",
    title: "Special functions and numerical methods",
    minutes: 14,
    goals: [
      "Say where Bessel and Legendre functions appear",
      "Use Euler's method and Newton's method and judge their error",
      "Explain how halving the step size changes the error",
    ],
    steps: [
      {
        say: "Some equations keep turning up, and their solutions are not sines and cosines. They got names: special functions. Then we compute what has no formula.",
        board: {
          title: "EP 302 · Lesson 4: Special functions, numerics",
          lines: [
            "Bessel, Legendre and gamma functions",
            "Euler's method and its error",
            "Newton's method for roots",
            "How wrong is the answer?",
          ],
        },
      },
      {
        say: "Bessel functions appear when waves live on a circle: a drum, a pipe, an optical fiber. They look like decaying cosines, and each has its own zeros.",
        board: {
          title: "Bessel functions Jₙ(x)",
          lines: [
            "Solve x²y'' + xy' + (x² − n²)y = 0",
            "J₀ zeros: 2.405, 5.520, 8.654, …",
            "J₁ zeros: 3.832, 7.016, 10.173, …",
            "J₂ first zero: 5.136",
          ],
        },
      },
      { say: "A round drum's waves separate into cos(nθ) times J_n(kr). The rim is fixed, so kR must land on a zero. Frequencies go as 2.405, 3.832, 5.136." },
      { say: "Divide by the first: 1, 1.59, 2.14. Not whole numbers. That is why a drum has no clear pitch, while a string, with 1, 2, 3, does." },
      { say: "Real drums are not ideal. Air loading and a stiff membrane shift the ratios, but the lesson holds: Bessel zeros are not whole multiples of the first." },
      {
        check: {
          ask: "A circular drum's first two frequencies are in the ratio 1 : 1.59. How does it sound, compared with a string whose modes are 1 : 2 : 3?",
          replies: ["Without a clear pitch, since the overtones are not whole multiples", "Higher, but just as pure", "Exactly an octave apart", "Too quiet to hear"],
          right: 0,
          why: "A string's overtones are whole multiples, which the ear hears as one pitch. A drum's Bessel zeros are not, so it thuds. A kettledrum's air-filled bowl pulls its overtones near whole ratios.",
        },
      },
      {
        lab: {
          title: "Light through a round pinhole",
          at: 1,
          intro: "Bessel zeros turn up in light too. Come to the optical table: Ellis has a 532 nm laser, a 0.10 mm pinhole and a screen 2.0 m away. Goggles on.",
          steps: [
            { do: "Open the shutter on the pinhole", see: "A bright round spot surrounded by faint concentric rings, dark between them. It is not a sharp-edged dot: it is a bull's-eye." },
            { do: "Measure the first dark ring", see: "Its radius on the screen is about 13 mm. The pattern is J₁(x)/x squared, with x = πD sin θ/λ. The first zero of J₁ is 3.832." },
            {
              do: "Check the predicted angle",
              ask: "Setting x = 3.832 gives sin θ = 1.22 λ/D. With λ = 532 nm and D = 0.10 mm, the angle is about:",
              replies: ["6.5 mrad", "0.65 mrad", "65 mrad"],
              right: 0,
              why: "θ = 1.22 × 532e-9 / 1.0e-4 = 6.5 × 10⁻³ rad. At 2.0 m that is 13 mm, matching what you measured. The factor 1.22 is 3.832 divided by π.",
            },
            { do: "Swap in a 0.20 mm pinhole", see: "The bull's-eye shrinks to half the size: the first ring is now 6.5 mm out. Bigger apertures give tighter spots, the same trade as the slit." },
          ],
          record: "In your own words: where does the number 1.22 come from?",
          after: "That 1.22 limits every camera and telescope. It comes from the first zero of a Bessel function.",
        },
      },
      { say: "On a sphere, Legendre polynomials take the job: P₀ = 1, P₁ = x, P₂ = (3x² − 1)/2. They split a potential into monopole, dipole and quadrupole terms." },
      { say: "The gamma function extends the factorial: Γ(n + 1) = n!. It also gives Γ(½) = √π, tied to the area under e^(−x²). Both turn up in statistics." },
      {
        say: "Most equations have no formula, so we compute. Euler's method follows the slope in small steps. For y' = −y, y(0) = 1, the exact answer is e^(−t).",
        board: {
          title: "Euler's method",
          lines: [
            "yₙ₊₁ = yₙ + h f(tₙ, yₙ)",
            "y' = −y, h = 0.5:  1 → 0.5 → 0.25  at t = 1",
            "Exact: e⁻¹ = 0.3679, so error 0.118",
            "h = 0.25: y(1) = 0.316.  h = 0.125: 0.344",
          ],
        },
      },
      {
        say: "Look at the errors: 0.118, then 0.051, then 0.024. Halving the step roughly halves the error. Euler's error goes as h. Better methods fall faster.",
        board: {
          title: "Error against step size h",
          lines: [
            "Euler:     error ∝ h       (halve h, error ÷ 2)",
            "Midpoint:  error ∝ h²      (halve h, error ÷ 4)",
            "Runge–Kutta 4:  error ∝ h⁴ (halve h, error ÷ 16)",
            "RK4 needs 4 slope evaluations per step",
          ],
        },
      },
      {
        check: {
          ask: "Euler's method with h = 0.1 has an error of 0.020 in the answer. About what error should h = 0.05 give?",
          replies: ["0.040", "0.020", "0.010", "0.0013"],
          right: 2,
          why: "Euler's error is proportional to h, so halving h halves the error: 0.010. The 0.0013 reply treats it as an RK4 error, which falls 16-fold. A fourth-order method earns its extra evaluations.",
        },
      },
      {
        solve: {
          title: "Euler by hand",
          prompt: "Solve y' = −y with y(0) = 1 using Euler's method with step h = 0.2. Find y(1.0) after 5 steps, to three decimals. (Each step multiplies y by 1 − h.)",
          answer: 0.328,
          tolerance: 0.001,
          hints: [
            "Each step: yₙ₊₁ = yₙ + 0.2(−yₙ) = 0.8 yₙ.",
            "After 5 steps y = 0.8⁵ = 0.32768.",
          ],
          solution: "Each step multiplies y by 0.8. After five steps y = 0.8⁵ = 0.32768 ≈ 0.328. The exact value is e⁻¹ = 0.3679, so the error is 0.040. At h = 0.1 the error would be about half of that.",
          after: "A 0.040 error from five steps. Smaller steps help, but slowly. That is why people use Runge–Kutta.",
        },
      },
      {
        say: "Newton's method finds roots. To solve f(x) = 0, slide to where the tangent line crosses zero, and repeat. Each step about doubles the correct digits.",
        board: {
          title: "Newton's method for √2",
          lines: [
            "xₙ₊₁ = xₙ − f(xₙ) / f'(xₙ),   f = x² − 2",
            "x₀ = 1 → x₁ = 1.5 → x₂ = 1.41667 → x₃ = 1.414216",
            "Errors: 0.414, 0.086, 0.0025, 0.000002",
            "The error roughly squares each step",
          ],
        },
      },
      {
        solve: {
          title: "Newton for the square root of 5",
          prompt: "Solve x² = 5 with Newton's method, f(x) = x² − 5, starting at x₀ = 2. Find x₂ after two steps, to four decimals.",
          answer: 2.2361,
          tolerance: 0.0002,
          hints: [
            "xₙ₊₁ = xₙ − (xₙ² − 5)/(2xₙ). First step from x₀ = 2: 2 − (4 − 5)/4 = 2.25.",
            "x₂ = 2.25 − (5.0625 − 5)/4.5 = 2.25 − 0.01389 = 2.23611.",
          ],
          solution: "x₁ = 2 − (4 − 5)/4 = 2.25. x₂ = 2.25 − (2.25² − 5)/(2 × 2.25) = 2.25 − 0.0625/4.5 = 2.236111. The true √5 is 2.236068, so two steps give four digits.",
          after: "Two steps from a rough guess. Newton's method is the idea behind many square-root routines in computers.",
        },
      },
      { say: "How wrong is the answer? Run two step sizes and compare. If they agree to three digits, trust about three. One run alone proves nothing." },
      {
        note: {
          prompt: "Pick a problem from your own field. Which numerical method would you use, and how would you check its error?",
          example: "A cooling cup: Euler on dT/dt. Check by halving h and seeing the answer change.",
        },
      },
      { pause: PAUSE },
      { say: "That is the toolkit: waves in a sum, equations by separation, integrals by residues, and computation with an honest error bar." },
    ],
    recap: [
      "Bessel functions solve waves on a circle. A drum's frequencies follow their zeros, 2.405, 3.832, 5.136, which are not whole multiples.",
      "A circular aperture gives a first dark ring at sin θ = 1.22 λ/D, where 1.22 = 3.832/π comes from J₁'s first zero.",
      "Euler's method has error ∝ h, midpoint ∝ h², and Runge–Kutta 4 ∝ h⁴. Halving h cuts the error by 2, 4 and 16.",
      "Newton's method xₙ₊₁ = xₙ − f/f' roughly squares its error each step. Check any numerical answer by changing the step size.",
    ],
    words: [
      { term: "Bessel function", means: "a solution of Bessel's equation; waves on a circle or cylinder" },
      { term: "Legendre polynomial", means: "a solution on a sphere; splits potentials into multipoles" },
      { term: "gamma function", means: "Γ, the extension of the factorial: Γ(n + 1) = n!" },
      { term: "Euler's method", means: "following the slope in small steps to solve an ODE" },
      { term: "Runge–Kutta", means: "a family of methods with much smaller error per step; RK4 is standard" },
      { term: "Newton's method", means: "finding a root by repeatedly sliding down a tangent line" },
    ],
    homework: {
      deed: "Code Euler and Newton in a spreadsheet and test the error",
      how: "In a spreadsheet, solve y' = −y from y(0) = 1 with Euler's method to t = 1, using h = 0.2, 0.1 and 0.05. Record the error against e⁻¹ = 0.3679 for each. Then use Newton's method for x² = 7 starting at 2 and write the first four iterates. Write two sentences on how the Euler error changed as h shrank.",
    },
  },
];

export const EXAM = [
  {
    ask: "A signal is odd: f(−x) = −f(x), with period 2π. Which Fourier terms does it need?",
    replies: ["Only cosines", "Only sines", "Both, equally", "None: its series is zero"],
    right: 1,
    why: "The cosine integrals aₙ = (1/π)∫ f cos(nx) dx vanish for an odd f, since the integrand is odd. Only sines remain, as in the square wave.",
  },
  {
    ask: "A square wave's Fourier series is (4/π)[sin x + sin 3x / 3 + sin 5x / 5 + …]. Why are the even harmonics missing?",
    replies: ["The wave has a jump", "The wave is even", "The wave has half-period symmetry, so even harmonics cancel", "Its period is 2π, so only odd n fit"],
    right: 2,
    why: "The wave repeats flipped after half a period: f(x + π) = −f(x). That cancels every even harmonic, leaving odd ones. Evenness would remove sines, which is a different symmetry.",
  },
  {
    ask: "A short pulse is stretched to ten times its width in time. What happens to the width of its frequency spectrum?",
    replies: ["It gets ten times narrower", "It stays the same", "It gets ten times wider", "It becomes a single line"],
    right: 0,
    why: "Width in time and width in frequency are inversely related. A pulse ten times longer has a spectrum ten times narrower, since the zeros sit at k = 2π/a.",
  },
  {
    ask: "A copper rod and an identical iron rod both start at the same hot, smooth temperature profile, ends held cold. Copper has the larger diffusivity α. Which cools faster, and why?",
    replies: ["Iron, since its τ = L²/(απ²) is shorter", "Copper, since its τ = L²/(απ²) is shorter", "They cool alike, since the modes match", "Iron, since it has fewer modes"],
    right: 1,
    why: "The time constant of the slowest mode is τ = L²/(απ²). A larger α makes τ shorter, so copper settles faster. The mode shapes match, but their decay rates do not.",
  },
  {
    ask: "A guitar string's fundamental is 220 Hz. The string is shortened by pressing a fret to 3/4 of its length, at the same tension. What is the new fundamental?",
    replies: ["165 Hz", "293 Hz", "220 Hz", "440 Hz"],
    right: 1,
    why: "f₁ = c/(2L) and c stays the same, so f₁ goes as 1/L. Shortening to 3/4 multiplies the pitch by 4/3: 220 × 4/3 = 293 Hz.",
  },
  {
    ask: "A driven oscillator is pushed far above its natural frequency. What is the phase of its motion relative to the push, and its size?",
    replies: ["In phase and large", "A quarter cycle behind and large", "Nearly opposite and small", "A quarter cycle ahead and small"],
    right: 2,
    why: "For ω much larger than ω₀, X ≈ −F/ω², which is negative: opposite in phase to the push. It is small because the mass is too slow to follow it.",
  },
  {
    ask: "A response function has two poles at ω = ±10 + 0.5i. What does the small imaginary part tell you?",
    replies: ["The system is lightly damped, with a sharp resonance near 10", "The system is heavily damped", "The system is unstable and grows without limit", "The resonance is at 0.5"],
    right: 0,
    why: "The poles sit at height γ/2 = 0.5 above the real axis, so γ = 1: light damping, with ω₀ ≈ 10. The resonance is near ω = 10 and about 1 wide.",
  },
  {
    ask: "f(z) = 1/(z² + 4). Which closed-loop result gives the integral of 1/(x² + 4) over the whole real line?",
    replies: ["2πi × residue at z = 2, giving π", "The integral does not exist", "2πi × residue at z = −2i, giving −π/2", "2πi × residue at z = 2i, giving π/2"],
    right: 3,
    why: "Close the loop in the upper half plane. The only pole inside is at 2i, with residue 1/(2 · 2i) = 1/(4i). 2πi × that is π/2, which equals π/a for a = 2.",
  },
  {
    ask: "A numerical method has error proportional to h⁴. The step size is cut from 0.2 to 0.1. By what factor does the error fall?",
    replies: ["2", "4", "8", "16"],
    right: 3,
    why: "Halving h cuts an h⁴ error by 2⁴ = 16. This is Runge–Kutta 4. An h method (Euler) would improve by only 2.",
  },
  {
    ask: "Newton's method on x² = 10 starts at x₀ = 3. What is x₁?",
    replies: ["3.3333", "3.0000", "3.1667", "3.1623"],
    right: 2,
    why: "x₁ = 3 − (9 − 10)/(2 × 3) = 3 + 1/6 = 3.1667. The true value is 3.1623, so one step already gets two digits. 3.1623 is the answer itself, not one step.",
  },
];
