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
  // ═════════════════════════════════════════════ Unit 2 · Practice (lessons 5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: "ep302-5",
    title: "Fourier practice: smoothness, periods and sampled data",
    minutes: 13,
    goals: [
      "Expand a triangle wave and a wave of any period",
      "Read a sampled spectrum: bin spacing, Nyquist and aliasing",
      "Catch the common slips in a Fourier calculation",
    ],
    steps: [
      {
        say: "Welcome back. Unit 1 gave you the tools. Now we use them on harder cases until they feel ordinary. First, more Fourier series.",
        board: {
          title: "EP 302 · Lesson 5: Fourier practice",
          lines: [
            "Worked: the triangle wave",
            "Any period L, not just 2π",
            "Sampled data: bins, Nyquist, aliasing",
            "The slips people make, and how to catch them",
          ],
        },
      },
      {
        say: "Worked example: f(x) = |x| on (−π, π), repeated. It is even, so only cosines. The integrals give a constant and odd cosines falling like 1/n².",
        board: {
          title: "The triangle wave |x|",
          lines: [
            "a₀/2 = π/2   (the average height)",
            "aₙ = −4/(πn²) for odd n,  0 for even n",
            "|x| = π/2 − (4/π)[cos x + cos 3x/9 + cos 5x/25 + …]",
            "Jump: falls like 1/n.  Kink: like 1/n².",
          ],
        },
      },
      { say: "Here is a rule worth keeping. The smoother the signal, the faster its coefficients fall." },
      { say: "A jump gives coefficients like 1/n, a kink like 1/n², and a wave smooth everywhere falls faster than any power of n." },
      {
        check: {
          ask: "A sawtooth has a jump; a triangle wave only a corner. Whose harmonics die away faster?",
          replies: ["The sawtooth's", "The triangle's", "They fall at the same rate"],
          right: 1,
          why: "A jump gives coefficients like 1/n, a corner like 1/n². The triangle is smoother, so its high harmonics are far weaker. That is why it sounds mellow and a sawtooth sounds buzzy.",
        },
      },
      {
        solve: {
          title: "One coefficient of the triangle wave",
          prompt: "For f(x) = |x| on (−π, π), aₙ = −4/(πn²) for odd n. What is the size |a₃| of the cos 3x coefficient, to three decimals?",
          answer: 0.141,
          tolerance: 0.001,
          hints: [
            "Put n = 3: 4/(π × 9).",
            "4 / 28.27 = 0.1415.",
          ],
          solution: "|a₃| = 4/(9π) = 4/28.274 = 0.1415. Compare |a₁| = 4/π = 1.273: the third harmonic is a ninth of the first, where in the square wave it was a third.",
          after: "A ninth, not a third. That one number is the difference between a mellow tone and a buzzy one.",
        },
      },
      {
        say: "Real signals rarely have period 2π. For period L, write cos(2πnx/L), and take the coefficients as (2/L) times the integral over one period.",
        board: {
          title: "Any period L",
          lines: [
            "f(x) = a₀/2 + Σ [aₙ cos(2πnx/L) + bₙ sin(2πnx/L)]",
            "aₙ = (2/L) ∫ f cos(2πnx/L) dx   over one period",
            "Slip 1: forgetting the ½ on a₀",
            "Slip 2: integrating over the wrong interval",
            "Check: does the sum's average equal f's average?",
          ],
        },
      },
      { say: "A good check on any series: set x where you know f. For the triangle at x = 0, the series must give 0. It does: π/2 − (4/π)(π²/8) = 0." },
      {
        lab: {
          title: "A grating as a Fourier series",
          at: 2,
          intro: "Come to the laser bench. A Ronchi ruling is a square wave made of glass: 100 line pairs per millimeter, clear and dark of equal width. Goggles on.",
          steps: [
            { do: "Put on the goggles and send the 650 nm beam through it", see: "A row of bright dots on the screen 1.0 m away: a strong center, then dots on both sides. Each dot is one harmonic of the ruling." },
            {
              do: "Find the second-order dots",
              ask: "Where the second-order dots should be, you see almost nothing. Why?",
              replies: ["The ruling is a 50% square wave, so even harmonics vanish", "The laser is too weak", "Second orders always miss"],
              right: 0,
              why: "Equal clear and dark lines make a square wave with half-period symmetry. Its even Fourier coefficients are zero, so the even orders go missing. Nature is computing the series.",
            },
            {
              do: "Compare the third-order dot with the first",
              ask: "The amplitudes go as 1/m for odd m. How bright is order 3 next to order 1?",
              replies: ["About 1/9 as bright", "About 1/3 as bright", "Just as bright"],
              right: 0,
              why: "Brightness is amplitude squared. The amplitude ratio is 1/3, so the intensity ratio is 1/9. Priya's power meter reads 1.6 mW at order 1 and 0.18 mW at order 3.",
            },
            { do: "Measure the first dot's distance from center", see: "65 mm. sin θ = λ/d = 650 nm / 10 µm = 0.065, and 0.065 × 1.0 m = 65 mm." },
          ],
          after: "A grating's orders are its Fourier coefficients, laid out in space. Spectrometers in every lab work this way.",
        },
      },
      { say: "The grating computed its spectrum with light. Every lab instrument today hands you samples instead, and a computer does the work." },
      { say: "So: sampled data. A computer never sees a smooth signal. It sees N samples taken at rate fs, which last T = N/fs seconds." },
      {
        say: "The discrete Fourier transform, computed by the FFT, gives bins spaced 1/T apart, up to the Nyquist frequency fs/2. Longer records give finer bins.",
        board: {
          title: "A sampled spectrum",
          lines: [
            "Record length T = N / fs",
            "Bin spacing Δf = 1/T = fs / N",
            "Highest frequency: Nyquist, fs/2",
            "Above fs/2, a tone folds back: f → |f − k·fs|",
          ],
        },
      },
      {
        solve: {
          title: "Bins of a sound recording",
          prompt: "You record 2.0 seconds of sound at fs = 8000 samples per second and take its FFT. What is the spacing between frequency bins, in hertz?",
          answer: 0.5,
          tolerance: 0.01,
          unit: "Hz",
          hints: [
            "Δf = 1/T, where T is the length of the record.",
            "T = 2.0 s, so Δf = 1/2.0.",
          ],
          solution: "N = 8000 × 2.0 = 16,000 samples. Δf = fs/N = 8000/16,000 = 0.5 Hz, the same as 1/T. The spectrum runs to the Nyquist frequency, 4000 Hz.",
          after: "Want finer bins? Record longer. Sampling faster only raises the top frequency.",
        },
      },
      { say: "One more trap: a tone above Nyquist does not vanish. It folds back and shows up as a false lower tone. Watch for it." },
      {
        check: {
          ask: "A 2500 Hz tone is sampled at 4000 Hz with no filter in front. Where does it show up in the spectrum?",
          replies: ["At 2500 Hz", "At 1500 Hz", "At 6500 Hz", "Nowhere"],
          right: 1,
          why: "Nyquist is 2000 Hz, so 2500 Hz is too high. It folds back to 4000 − 2500 = 1500 Hz. That is aliasing; a low-pass filter before the sampler prevents it.",
        },
      },
      { say: "Check your own work three ways. First: does the series' average, a₀/2, match the signal's average?" },
      { say: "Second: does a point you know come out right? Third: do the coefficients fall as fast as the signal's smoothness says they should?" },
      {
        explain: {
          ask: "In your own words: why does a smooth signal need fewer Fourier terms than one with a jump?",
          look: ["jump", "smooth", "harmonics", "1/n", "fall"],
          model: "A sharp jump can only be built from many high harmonics, so its coefficients fall slowly, like 1/n. A smooth curve is mostly its low harmonics, and the rest fall off fast.",
        },
      },
      { pause: PAUSE },
      { say: "Next we practice the heat and wave equations on shapes that are not so tidy: plucked strings, drums, and rods that do not start at zero." },
    ],
    recap: [
      "The triangle wave |x| is π/2 − (4/π)[cos x + cos 3x/9 + …]. A kink gives 1/n², a jump 1/n: smoother signals need fewer terms.",
      "For period L use cos(2πnx/L) and coefficients (2/L)∫. Check the average and a known point.",
      "A sampled record of length T has bins 1/T apart, up to Nyquist fs/2. Tones above it alias down.",
      "A Ronchi ruling is a square wave in glass: its diffraction orders are its Fourier coefficients, with the even ones missing.",
    ],
    words: [
      { term: "triangle wave", means: "a periodic wave of straight ramps; its harmonics fall like 1/n²" },
      { term: "DFT / FFT", means: "the discrete Fourier transform of sampled data; the FFT is the fast way to compute it" },
      { term: "bin spacing", means: "the frequency step of a sampled spectrum, 1/T for a record T long" },
      { term: "Nyquist frequency", means: "half the sampling rate, the highest frequency a record can show" },
      { term: "Ronchi ruling", means: "a grating of equal clear and dark lines, a square wave in glass" },
    ],
    homework: {
      deed: "See harmonics and bin spacing in a spectrum of your own voice",
      how: "Install a free audio tool: Audacity on a computer, or the phyphox app on a phone. Record yourself humming one steady note for 2 seconds. In Audacity choose Analyze > Plot Spectrum; in phyphox use Audio Spectrum. Write down the frequency of the strongest peak and of the next two peaks above it. Are they whole multiples? Change the FFT size (Audacity's Size box) from 1024 to 16384 and note how the peaks sharpen. Write three sentences on what you saw.",
      link: "https://www.audacityteam.org/",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: "ep302-6",
    title: "Separation of variables on harder shapes",
    minutes: 13,
    goals: [
      "Find the modes of a plucked string and where the pluck silences some",
      "Compute the frequencies of a rectangular drum",
      "Handle ends that are not held at zero",
    ],
    steps: [
      {
        say: "Today, separation of variables on messier problems: a plucked string, a rectangular drum, and a rod whose ends are held at different temperatures.",
        board: {
          title: "EP 302 · Lesson 6: Harder shapes",
          lines: [
            "The plucked string",
            "A rectangular drum: two indices",
            "Ends not at zero: subtract the steady state",
            "Mode amplitudes in time",
          ],
        },
      },
      { say: "Worked example. Pluck a string of length L at its middle to height h, from rest. The start is a triangle, so we need its sine coefficients." },
      {
        say: "The answer has only odd modes, falling like 1/n². Each mode then rings at its own frequency nc/(2L).",
        board: {
          title: "A string plucked at the middle",
          lines: [
            "u(x,0) = triangle, peak h at x = L/2",
            "bₙ = (8h / n²π²) sin(nπ/2)",
            "Even n: sin(nπ/2) = 0, so no even modes",
            "u = Σ bₙ sin(nπx/L) cos(nπct/L)",
          ],
        },
      },
      { say: "The general rule: a mode with a node at the pluck point is not excited. Pluck at the middle and every even mode, which has a node there, stays silent." },
      {
        check: {
          ask: "A guitarist plucks a string one fifth of the way along. Which harmonics are missing?",
          replies: ["The 2nd, 4th, 6th…", "The 5th, 10th, 15th…", "The 3rd, 6th, 9th…", "None"],
          right: 1,
          why: "Mode n has nodes at L/n, 2L/n… Modes 5, 10, 15 all have a node at L/5, so a pluck there cannot start them. This is why where you pick changes a guitar's tone.",
        },
      },
      {
        say: "Now a rectangle, a by b, edges fixed. Separate in x, in y and in t. Each mode needs two whole numbers, m and n, one for each direction.",
        board: {
          title: "A rectangular membrane",
          lines: [
            "u = sin(mπx/a) sin(nπy/b) cos(ωt)",
            "f_mn = (c/2) √[ (m/a)² + (n/b)² ]",
            "Square, a = b:  f₁₂ = f₂₁  (two shapes, one pitch)",
            "Ratios are not whole numbers: a drum is not a string",
          ],
        },
      },
      {
        solve: {
          title: "The lowest note of a square drum",
          prompt: "A square drumhead 0.30 m on a side has wave speed c = 60 m/s. Using f_mn = (c/2)√[(m/a)² + (n/b)²], what is the fundamental f₁₁ in hertz?",
          answer: 141,
          tolerance: 1,
          unit: "Hz",
          hints: [
            "m = n = 1, a = b = 0.30 m: √[(1/0.3)² + (1/0.3)²] = √2 / 0.3.",
            "(60/2) × 1.4142 / 0.30 = 30 × 4.714.",
          ],
          solution: "f₁₁ = (c/2)√2/a = 30 × 1.4142 / 0.30 = 141.4 Hz. The next mode, f₁₂ = f₂₁ = 30 × √5 / 0.30 = 223.6 Hz, is 1.58 times higher, not twice.",
          after: "1 to 1.58. Uneven overtones are why a drum thuds instead of singing a clear note.",
        },
      },
      { say: "Notice the square drum: f₁₂ and f₂₁ are two different shapes with one pitch. Physicists call such modes degenerate." },
      { say: "A common slip: ends that are not at zero. A rod with one end at 0 °C and the other at 100 °C does not fit sines. The sines need zero at both ends." },
      {
        say: "The fix: subtract the steady state first. The leftover is zero at both ends, so it is a sine series that decays. Add the steady state back at the end.",
        board: {
          title: "Ends not at zero",
          lines: [
            "u(x,t) = u_s(x) + v(x,t)",
            "Steady: u_s'' = 0, so u_s = T₀ + (T₁ − T₀) x/L",
            "v = 0 at both ends: a decaying sine series",
            "As t → ∞, v → 0 and u → the straight line",
          ],
        },
      },
      {
        check: {
          ask: "A rod has both ends insulated, so no heat leaves. Which functions fit its modes?",
          replies: ["Sines only", "Cosines, plus a constant that never decays", "Exponentials in x", "Bessel functions"],
          right: 1,
          why: "Insulated ends mean ∂u/∂x = 0 there, which cosines satisfy. The n = 0 mode is a constant: the average temperature, which cannot change when no heat escapes.",
        },
      },
      {
        solve: {
          title: "How much of a mode is left",
          prompt: "In the copper rod of Lesson 2, the slowest mode has τ = 228 s. It starts with amplitude b₁ = 40 °C above the steady state. What is its amplitude after 456 s?",
          answer: 5.41,
          tolerance: 0.05,
          unit: "°C",
          hints: [
            "The mode decays as b₁ e^(−t/τ). Here t/τ = 456/228 = 2.",
            "40 × e⁻² = 40 × 0.1353.",
          ],
          solution: "After two time constants, b₁ e⁻² = 40 × 0.1353 = 5.41 °C. The n = 3 mode decays 9 times as fast, so by then it is gone: e⁻¹⁸ of its start.",
          after: "Two time constants take away 86%. Five take away over 99%. Engineers use that rule of thumb constantly.",
        },
      },
      { say: "Check your work by the limits. At t = 0 the series must rebuild the starting shape." },
      { say: "As t grows, heat must flatten to the steady state, while a wave with no damping must keep its energy forever." },
      { say: "One more check: units. In f = (c/2)√[(m/a)²+…], c is m/s and 1/a is 1/m, so f comes out in 1/s. If the units fail, the formula is wrong." },
      {
        note: {
          prompt: "Write the three steps of separation of variables in your own words, and the one fix for ends that are not held at zero.",
          example: "Guess X(x)T(t); fit X to the ends; expand the start in those modes. Fix: subtract the straight steady line first.",
        },
      },
      { pause: PAUSE },
      { say: "Next: practice with complex numbers. More integrals by residues, and the poles that tell you whether a system settles or runs away." },
    ],
    recap: [
      "A string plucked at the middle has only odd modes, with amplitudes falling like 1/n². A mode with a node at the pluck point is never started.",
      "A rectangular drum's modes need two indices: f_mn = (c/2)√[(m/a)² + (n/b)²]. Its overtones are not whole multiples.",
      "Ends not held at zero: subtract the steady state, solve the rest as a decaying sine series, then add it back.",
      "Check by limits and units: the series must rebuild the start, settle to the steady state, and come out in the right units.",
    ],
    words: [
      { term: "mode", means: "a shape that keeps its form and only changes in size over time" },
      { term: "node", means: "a point that stays still in a mode" },
      { term: "steady state", means: "the solution left when nothing changes in time any more" },
      { term: "degenerate modes", means: "two different mode shapes with the same frequency, like f₁₂ and f₂₁ on a square" },
      { term: "insulated boundary", means: "an end where no heat flows: ∂u/∂x = 0" },
    ],
    homework: {
      deed: "Hear pluck position change a string's harmonics",
      how: "Use a guitar, ukulele or any stretched string or rubber band over a box. Pluck the same string once near the middle and once near one end, and record each with Audacity (Plot Spectrum) or the phyphox app. Write down the first six peaks of each. Check which harmonics grow weaker when you pluck at the middle, and explain it in two sentences using nodes. If you have no string, sketch the first four modes and mark where each has its nodes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: "ep302-7",
    title: "Residue practice and the poles of stability",
    minutes: 13,
    goals: [
      "Find a residue at a double pole and use it in an integral",
      "Turn an angle integral into a contour integral",
      "Read whether a system is stable from its poles",
    ],
    steps: [
      {
        say: "Today is practice with complex numbers: harder residues, a new kind of integral, and the most useful reading of poles in engineering.",
        board: {
          title: "EP 302 · Lesson 7: Residue practice",
          lines: [
            "Residues at double poles",
            "Integrals over an angle, 0 to 2π",
            "Which half plane? The common slip",
            "Poles and stability",
          ],
        },
      },
      {
        say: "Worked example: the integral of 1/(x² + 1)² over the whole line. Close upward. The pole at z = i is now double, so the simple formula fails.",
        board: {
          title: "A double pole",
          lines: [
            "Order-2 pole at z₀: Res = d/dz [ (z − z₀)² f(z) ] at z₀",
            "f = 1/(z² + 1)²,  (z − i)² f = 1/(z + i)²",
            "d/dz: −2/(z + i)³ at z = i → −2/(2i)³ = 1/(4i)",
            "∫ = 2πi × 1/(4i) = π/2",
          ],
        },
      },
      { say: "Notice the pattern: for an order-m pole, multiply by (z − z₀)^m, differentiate m − 1 times, and divide by (m − 1)!." },
      { say: "Always sanity-check. 1/(x²+1)² is positive and smaller than 1/(x²+1), whose integral is π. So the answer must be positive and below π. π/2 passes." },
      {
        say: "A new kind: integrals over a full turn of an angle. Put z = e^(iθ). Then cos θ = (z + 1/z)/2, dθ = dz/(iz), and the path is the unit circle.",
        board: {
          title: "An angle integral",
          lines: [
            "∫₀^2π dθ / (2 + cos θ)",
            "z = e^(iθ):  becomes ∮ 2 dz / [ i (z² + 4z + 1) ]",
            "Poles at z = −2 ± √3; only −2 + √3 is inside",
            "Result: 2π/√3 ≈ 3.628",
          ],
        },
      },
      {
        solve: {
          title: "Check the angle integral",
          prompt: "Evaluate ∫₀^2π dθ / (2 + cos θ). The residue method gives 2π/√3. Give the number to three decimals.",
          answer: 3.628,
          tolerance: 0.002,
          hints: [
            "√3 = 1.7321.",
            "2π = 6.2832. Divide: 6.2832 / 1.7321.",
          ],
          solution: "2π/√3 = 6.2832 / 1.7321 = 3.6276. Sanity check: 1/(2 + cos θ) lies between 1/3 and 1, so the integral lies between 2π/3 = 2.09 and 2π = 6.28. 3.628 fits.",
          after: "A bound you can do in your head caught nothing wrong. Do it every time anyway; one day it will.",
        },
      },
      {
        check: {
          ask: "You need ∫ e^(−ikx)/(x² + 1) dx with k > 0. Which way should you close the contour?",
          replies: ["Upward, as always", "Downward, where e^(−ikz) dies away", "Either way gives the same", "Along the imaginary axis"],
          right: 1,
          why: "With z = x + iy, e^(−ikz) = e^(−ikx) e^(ky). For k > 0 that shrinks only when y < 0. Close downward, so the big arc adds nothing; the loop runs clockwise, so take −2πi.",
        },
      },
      { say: "That half-plane choice is the most common slip. The rule: close where the exponential shrinks." },
      { say: "Check it by putting z = iR and z = −iR with R large, and seeing which one makes the exponential vanish." },
      { say: "A second slip: closing downward runs the loop clockwise. That flips the sign, so it is −2πi times the residues, not +2πi." },
      {
        say: "Now the reading that engineers use daily. A linear system's response is a sum of terms e^(st), one for each pole s of its transfer function.",
        board: {
          title: "Poles and stability",
          lines: [
            "Response = Σ Aₖ e^(sₖ t), one term per pole sₖ",
            "Re s < 0: the term decays     → stable",
            "Re s > 0: the term grows      → unstable",
            "Im s ≠ 0: it oscillates at |Im s| rad/s",
          ],
        },
      },
      { say: "So stability is a picture: draw the poles in the complex plane. If every one sits left of the imaginary axis, the system settles." },
      {
        check: {
          ask: "A system's poles are at s = 0.2 ± 3i. What does it do after a small kick?",
          replies: ["It settles quietly", "It oscillates and grows", "It drifts without oscillating", "It stays exactly still"],
          right: 1,
          why: "The real part, +0.2, is positive, so e^(0.2t) grows. The imaginary part, 3, makes it oscillate at 3 rad/s. A swinging that builds up: unstable.",
        },
      },
      {
        solve: {
          title: "An impulse response at one second",
          prompt: "A filter's transfer function is 1/((s + 1)(s + 3)). Its impulse response is (e^(−t) − e^(−3t))/2, found from the residues. What is its value at t = 1 s, to three decimals?",
          answer: 0.159,
          tolerance: 0.001,
          hints: [
            "e^(−1) = 0.3679 and e^(−3) = 0.0498.",
            "(0.3679 − 0.0498) / 2.",
          ],
          solution: "h(1) = (0.3679 − 0.0498)/2 = 0.3181/2 = 0.159. The residues at s = −1 and −3 are +½ and −½, which give the two terms. The slow pole, −1, dominates later.",
          after: "The pole nearest the axis rules the long run. Engineers call it the dominant pole.",
        },
      },
      { say: "Check yourself: at t = 0 that response is (1 − 1)/2 = 0, as it must be for a second-order filter. And it decays, as poles at −1 and −3 promise." },
      {
        explain: {
          ask: "In your own words: how can you tell from a system's poles whether it settles down, rings, or runs away?",
          look: ["real part", "imaginary", "decay", "grow", "oscillate"],
          model: "Each pole gives a term e^(st). A negative real part decays, a positive one grows. A nonzero imaginary part makes it oscillate. All poles left of the axis means stable.",
        },
      },
      { pause: PAUSE },
      { say: "Next: numerical practice. One Runge–Kutta step by hand, the step size that keeps a method stable, and a grid for the heat equation." },
    ],
    recap: [
      "At a double pole the residue is the derivative of (z − z₀)² f. It gives ∫ dx/(x² + 1)² = π/2.",
      "Over a full turn of θ, put z = e^(iθ): the integral runs round the unit circle, and only poles inside it count.",
      "Close the contour where the exponential shrinks. Test it with z = ±iR before you trust it.",
      "Poles say stability: negative real parts decay, positive ones grow, imaginary parts oscillate. The pole nearest the axis dominates.",
    ],
    words: [
      { term: "double pole", means: "a pole of order 2, like 1/(z − z₀)²" },
      { term: "transfer function", means: "a system's output over input in the Laplace variable s" },
      { term: "stable", means: "every pole has a negative real part, so any kick dies away" },
      { term: "dominant pole", means: "the pole nearest the imaginary axis, which sets the slow, long-run behavior" },
      { term: "Laplace variable s", means: "a complex frequency: e^(st) decays, grows or oscillates by its real and imaginary parts" },
    ],
    homework: {
      deed: "Map the poles of three systems and predict their motion",
      how: "On paper, find the poles of these three: s² + 2s + 5, s² + 4s + 3 and s² − s + 4. For each, write whether it is stable and whether it oscillates. Then check your answers with a free tool: type 'roots of s^2 - s + 4' into WolframAlpha, or use a spreadsheet to plot e^(at)cos(bt) for each pole a ± bi over 0 to 5 seconds. Keep the page of work and the plots.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: "ep302-8",
    title: "Numerical practice: one RK4 step, stability and grids",
    minutes: 13,
    goals: [
      "Take one Runge–Kutta 4 step by hand",
      "Choose a step size that keeps Euler and the heat grid stable",
      "Spot rounding traps and Newton's method failing",
    ],
    steps: [
      {
        say: "Last practice lesson of the unit: numerical methods by hand, so you know what the computer is doing and when it will lie to you.",
        board: {
          title: "EP 302 · Lesson 8: Numerical practice",
          lines: [
            "One RK4 step, by hand",
            "Stability: when steps blow up",
            "The heat equation on a grid",
            "Rounding and Newton's failures",
          ],
        },
      },
      {
        say: "Worked example: y' = −y, y(0) = 1, h = 0.2. RK4 samples the slope four times and blends them: once at the start, twice at the middle, once at the end.",
        board: {
          title: "RK4 on y' = −y, h = 0.2",
          lines: [
            "k₁ = −1,  k₂ = −(1 − 0.1) = −0.9",
            "k₃ = −(1 − 0.09) = −0.91,  k₄ = −(1 − 0.182) = −0.818",
            "y₁ = 1 + (0.2/6)(k₁ + 2k₂ + 2k₃ + k₄)",
            "y₁ = 0.81873   exact e^(−0.2) = 0.81873",
          ],
        },
      },
      {
        solve: {
          title: "Your own RK4 step",
          prompt: "Take one RK4 step for y' = −y from y(0) = 1 with h = 0.5. Each step multiplies y by 1 − h + h²/2 − h³/6 + h⁴/24. Give y(0.5) to four decimals.",
          answer: 0.6068,
          tolerance: 0.0002,
          hints: [
            "1 − 0.5 + 0.125 − 0.020833 + 0.002604.",
            "Add them: 0.606771.",
          ],
          solution: "1 − 0.5 + 0.125 − 0.020833 + 0.002604 = 0.60677. The exact e^(−0.5) = 0.60653, so the error is 0.00024 from one big step. Euler would give 0.5, off by 0.107.",
          after: "Same step, an error 400 times smaller than Euler's. That is what four slope samples buy.",
        },
      },
      { say: "Notice the four k's were nearly equal. That is a good sign: big jumps between them mean your step is too large." },
      { say: "Now a trap. Use Euler on y' = −ky. Each step multiplies y by 1 − hk. If hk is above 2, that factor is below −1, and the answer flips sign and grows." },
      {
        check: {
          ask: "Euler's method on y' = −50y uses h = 0.05. What happens?",
          replies: ["It decays smoothly", "It flips sign each step and blows up", "It decays but slowly", "It stays at 1"],
          right: 1,
          why: "1 − hk = 1 − 2.5 = −1.5. Each step multiplies by −1.5, so the size grows and the sign alternates. The true solution decays fast. Keep h below 2/k = 0.04.",
        },
      },
      { say: "Equations with one very fast decay and one slow one are called stiff. They force tiny steps on explicit methods." },
      {
        say: "Implicit methods solve for the new value instead. Backward Euler is the simplest, and it stays stable at any step size.",
        board: {
          title: "Explicit against implicit",
          lines: [
            "Forward Euler: yₙ₊₁ = yₙ (1 − hk)     stable if hk < 2",
            "Backward Euler: yₙ₊₁ = yₙ / (1 + hk)  stable for all h",
            "Implicit: more work per step, far bigger steps",
            "Stiff problems: use an implicit solver",
          ],
        },
      },
      {
        say: "The heat equation on a grid: space step Δx, time step Δt. The simple explicit scheme is stable only while r = αΔt/Δx² stays at or below one half.",
        board: {
          title: "The heat equation on a grid",
          lines: [
            "uᵢⁿ⁺¹ = uᵢⁿ + r (uᵢ₊₁ⁿ − 2uᵢⁿ + uᵢ₋₁ⁿ)",
            "r = α Δt / Δx²",
            "Stable only if r ≤ ½",
            "Halve Δx and Δt must drop four times",
          ],
        },
      },
      {
        solve: {
          title: "The largest safe time step",
          prompt: "You simulate heat in copper, α = 1.11 × 10⁻⁴ m²/s, on a grid with Δx = 0.010 m, using the explicit scheme. What is the largest stable time step Δt, in seconds?",
          answer: 0.45,
          tolerance: 0.005,
          unit: "s",
          hints: [
            "Stable when αΔt/Δx² ≤ ½, so Δt ≤ Δx² / (2α).",
            "Δx² = 1.0 × 10⁻⁴. Divide by 2.22 × 10⁻⁴.",
          ],
          solution: "Δt ≤ Δx²/(2α) = 1.0e-4 / 2.22e-4 = 0.450 s. Refine to Δx = 0.005 m and the limit falls to 0.113 s: four times as many steps for every second simulated.",
          after: "That square law is why fine 3D thermal models run for hours, and why implicit schemes are worth their extra work.",
        },
      },
      {
        lab: {
          title: "A grid model against a real bar",
          at: 0,
          intro: "Come to the demonstration table. A copper bar has one end in ice water and four thermocouples along it, read by a laptop every second.",
          steps: [
            { do: "Start the logger and the laptop's grid model", see: "The bar starts at room temperature, 22 °C. The thermocouple nearest the ice drops first; the far ones lag behind." },
            {
              do: "Set the model's Δt to 1.0 s with Δx = 0.010 m",
              ask: "What will the model do?",
              replies: ["Match the bar closely", "Oscillate and blow up", "Run slower but stay right"],
              right: 1,
              why: "r = 1.11e-4 × 1.0 / 1.0e-4 = 1.11, well above ½. Within a few dozen steps the model's numbers swing wildly and grow. Real physics never does that.",
            },
            { do: "Reset with Δt = 0.40 s", see: "r = 0.44. The model's curves now follow the four thermocouples to within about 1 °C, the gap largest near the ice where the contact is imperfect." },
            { do: "Halve Δx to 0.005 m and keep Δt = 0.40 s", see: "It blows up again: r = 1.78. You must drop Δt to 0.10 s. Finer space costs four times the steps." },
          ],
          record: "In your notebook: the rule for a stable explicit heat step, and what you saw when it was broken.",
          after: "A blow-up is not a physics result. When a simulation explodes, check the step size before anything else.",
        },
      },
      { say: "In practice you rarely write these schemes yourself. SciPy's solve_ivp and MATLAB's ode45 pick the step for you, but they obey the same limits." },
      { say: "Rounding traps. Computers keep about 16 digits. Subtract two numbers that agree in 12 of them, and only 4 good digits are left. That is cancellation." },
      { say: "Newton's method can fail too. A zero derivative sends the next guess flying, and a bad start can cycle forever." },
      { say: "When it misbehaves, bisect first to trap the root in a small interval, then switch to Newton. Good library root-finders do exactly this." },
      {
        check: {
          ask: "You estimate f'(x) by [f(x + h) − f(x)]/h in double precision. Roughly which h gives the best answer?",
          replies: ["h = 10⁻¹⁶, as small as possible", "h = 10⁻⁸, a balance", "h = 1", "Any h, the result is exact"],
          right: 1,
          why: "Too big an h gives truncation error, too small a rounding error from cancellation. They balance near √(10⁻¹⁶) = 10⁻⁸ for this formula. Smaller is not always better.",
        },
      },
      {
        note: {
          prompt: "List three checks you will run on any numerical answer before you trust it.",
          example: "Halve the step and compare; check a case with a known answer; make sure it did not blow up or flip sign.",
        },
      },
      { pause: PAUSE },
      { say: "That ends the practice unit. Next unit: how people paid to do this work use these tools on real jobs, starting with a vibrating machine." },
    ],
    recap: [
      "RK4 blends four slope samples. One step of 0.5 on y' = −y is off by 0.00024, where Euler is off by 0.107.",
      "Euler on y' = −ky blows up when hk > 2. Stiff problems force tiny steps; implicit methods avoid that.",
      "The explicit heat scheme needs r = αΔt/Δx² ≤ ½. Halve Δx and Δt must fall fourfold.",
      "Beware cancellation and Newton's failures. A finite-difference step near 10⁻⁸ balances truncation and rounding.",
    ],
    words: [
      { term: "RK4", means: "the classic fourth-order Runge–Kutta method, four slope samples a step" },
      { term: "stability limit", means: "the largest step a method can take without its errors growing" },
      { term: "stiff equation", means: "one with very fast and very slow parts, forcing tiny explicit steps" },
      { term: "implicit method", means: "one that solves for the new value, like backward Euler; stable with big steps" },
      { term: "cancellation", means: "the loss of good digits when nearly equal numbers are subtracted" },
      { term: "bisection", means: "halving an interval that holds a root; slow but never fails" },
    ],
    homework: {
      deed: "Make a heat grid blow up and then fix it in a spreadsheet",
      how: "In a spreadsheet, lay out 11 cells across for a rod (Δx = 0.1), ends held at 0 and the inside starting at 100. Each new row is uᵢ + r(uᵢ₊₁ − 2uᵢ + uᵢ₋₁) from the row above. Put r in one cell. Fill 40 rows with r = 0.4, then change r to 0.6 and watch. Save both and write two sentences on what changed and why.",
    },
  },
  // ═════════════════════════════════════════════ Unit 3 · On the Job (lessons 9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: "ep302-9",
    title: "On the job: a vibration analyst reads a spectrum",
    minutes: 14,
    goals: [
      "Turn a running speed into the peaks a fault would make",
      "Use windowing and averaging to get a clean spectrum",
      "Report a finding to a maintenance manager in plain words",
    ],
    steps: [
      {
        say: "This unit is the work as it is really done. First case: a maintenance manager emails you. A ventilation fan at a plant has started to shake.",
        board: {
          title: "EP 302 · Lesson 9: The shaking fan",
          lines: [
            "The case: a fan that has started to shake",
            "Running speed and its multiples",
            "Windows, leakage and averaging",
            "The standard, the safety rule, the report",
          ],
        },
      },
      { say: "A technician bolts an accelerometer to the bearing housing and records 10 seconds at 10,000 samples a second. You get the file and run an FFT." },
      { say: "Vibration analysts work in Python with NumPy and SciPy, in MATLAB, or in a vendor's analysis program. The math underneath is the FFT you already know." },
      {
        say: "The fan runs at 1780 rpm. Divide by 60: the shaft turns 29.7 times a second. Every common fault leaves its mark at a multiple of that.",
        board: {
          title: "Faults by frequency (1× = running speed)",
          lines: [
            "1×: unbalance, a heavy spot going round",
            "2× (and 1×): misalignment between shafts",
            "Many harmonics: looseness",
            "Non-integer multiples like 3.57×: a bearing defect",
          ],
        },
      },
      {
        solve: {
          title: "Where misalignment would show",
          prompt: "The fan's shaft turns at 1780 rpm. Misalignment shows strongly at twice running speed. At what frequency, in hertz, should you look for it?",
          answer: 59.3,
          tolerance: 0.2,
          unit: "Hz",
          hints: [
            "Running speed in hertz: 1780 / 60.",
            "29.67 Hz × 2.",
          ],
          solution: "1× = 1780/60 = 29.67 Hz, so 2× = 59.33 Hz. Careful: in the U.S. mains power is 60 Hz, so a peak near 60 Hz could also be electrical. Your 10 s record has 0.1 Hz bins, fine enough to tell 59.3 from 60.0.",
          after: "Bin spacing is not academic. Without it you could not tell a mechanical fault from the power line.",
        },
      },
      { say: "Two tricks make the spectrum honest. A record rarely holds a whole number of cycles, so the ends do not meet, and a pure tone smears across many bins." },
      {
        say: "That smear is leakage. A window, like the Hann window, tapers the record to zero at both ends and keeps peaks narrow.",
        board: {
          title: "A clean spectrum",
          lines: [
            "Leakage: a tone spread over many bins",
            "Hann window: taper the ends to zero",
            "Average many short spectra (Welch's method)",
            "Trade-off: shorter pieces mean coarser bins",
          ],
        },
      },
      {
        check: {
          ask: "The spectrum shows a tall peak at 29.7 Hz and little else. What is the likeliest fault?",
          replies: ["Unbalance", "A bearing defect", "Looseness", "Aliasing"],
          right: 0,
          why: "A strong 1× peak, alone, is the classic sign of unbalance: a heavy spot on the rotor pulls once per turn. Dust built up on fan blades is a common cause.",
        },
      },
      {
        lab: {
          title: "An interferometer feels the floor",
          at: 1,
          intro: "Come to the optical table. A Michelson interferometer splits a 633 nm beam, bounces it off two mirrors and joins it again. It feels nanometers.",
          steps: [
            { do: "Turn off the table's air legs and watch the fringes", see: "The fringes on the photodiode slide back and forth. The laptop's FFT of the signal shows a peak at 29.8 Hz: the building's air handler, through the floor." },
            {
              do: "Count fringes as you press the mirror mount gently",
              ask: "Twelve fringes pass. Each fringe is λ/2 of mirror motion. How far did the mirror move?",
              replies: ["About 3.8 µm", "About 7.6 µm", "About 0.4 µm"],
              right: 0,
              why: "The light goes to the mirror and back, so one fringe is half a wavelength of motion: 633 nm / 2 = 316.5 nm. Twelve fringes are 3.8 µm.",
            },
            { do: "Float the table on its air legs again", see: "The 29.8 Hz peak drops by a factor of about 20. Isolation works best well above the table's own 1–2 Hz bounce." },
            {
              do: "Apply a Hann window in the laptop's software",
              ask: "What should change in the spectrum?",
              replies: ["The peak gets narrower, its skirts lower", "The peak moves to 60 Hz", "Nothing at all"],
              right: 0,
              why: "The window stops the record's ends from jumping, which cuts leakage. The peak sharpens and the noise floor around it falls, so small peaks nearby can be seen.",
            },
          ],
          record: "In your notebook: what the window did to the spectrum, and why.",
          after: "The same FFT, the same window, whether the sensor is a laser or a bolt-on accelerometer. The physics is the method.",
        },
      },
      { say: "Severity matters as much as frequency. ISO 20816 gives vibration levels for machine classes, from good to unacceptable, in mm/s RMS of velocity." },
      { say: "Averaging helps too. Cut the record into pieces, take each spectrum, and average them: random noise shrinks while real peaks stay." },
      { say: "And safety first. Before anyone touches the fan, its power is locked and tagged out. In the U.S. that is OSHA's rule, 29 CFR 1910.147." },
      { say: "You never reach into a running machine, and the sensor goes on only while the guards are in place or the power is locked out." },
      {
        check: {
          ask: "Your spectrum shows a peak at 106 Hz, about 3.57 times running speed, with sidebands. What do you advise?",
          replies: ["Ignore it: it is not a multiple", "Check the bearing: non-integer peaks point to a defect", "Rebalance the fan at once", "Change the sampling rate"],
          right: 1,
          why: "Bearing defects ring at frequencies set by the bearing's geometry, usually not whole multiples of running speed. The maker's data gives the exact ones to compare.",
        },
      },
      {
        say: "Then the report. A manager needs the finding, the evidence in one line, the action and the urgency. The FFT plot goes as an attachment.",
        board: {
          title: "The report",
          lines: [
            "Finding: unbalance on fan 3, 1× peak at 29.7 Hz",
            "Severity: 5.2 mm/s RMS, ISO zone C: plan a fix",
            "Action: clean the blades, then balance in place",
            "When: within two weeks; recheck after",
          ],
        },
      },
      { say: "People who do this are certified in categories I to IV under ISO 18436-2. It is a real career, and it runs on what you learned in Lesson 1." },
      {
        explain: {
          ask: "Explain to a manager with no math why the spectrum points to unbalance and not a bad bearing.",
          look: ["once", "turn", "running speed", "bearing", "peak"],
          model: "The shaking happens exactly once per turn of the fan, which is what a heavy spot does. A bad bearing would shake at odd frequencies that are not a whole number of turns.",
        },
      },
      { pause: PAUSE },
      { say: "Next case: heat. An electronics team asks whether a new part will run too hot, and how long it takes to warm up." },
    ],
    recap: [
      "Running speed in hertz is rpm/60. Unbalance shows at 1×, misalignment at 2×, looseness as many harmonics, bearings at non-integer multiples.",
      "A Hann window cuts leakage; averaging spectra cuts noise. Bin spacing 1/T must be fine enough to separate the peaks you care about.",
      "ISO 20816 grades vibration severity; machines are locked and tagged out before anyone touches them.",
      "The report gives the finding, the evidence, the action and the urgency, with the plot attached.",
    ],
    words: [
      { term: "accelerometer", means: "a sensor that measures vibration as acceleration" },
      { term: "running speed (1×)", means: "the shaft's turns per second, rpm/60" },
      { term: "spectral leakage", means: "a pure tone smeared across many bins because the record cuts it off" },
      { term: "Hann window", means: "a taper applied to a record before the FFT to cut leakage" },
      { term: "Welch's method", means: "averaging the spectra of many overlapping pieces of a record" },
      { term: "lockout/tagout", means: "isolating and locking a machine's energy before anyone works on it" },
      { term: "interferometer", means: "an instrument that measures tiny distances by counting light fringes" },
    ],
    homework: {
      deed: "Find the running speed of a fan at home from its sound",
      how: "Turn on a desk or ceiling fan you own, standing well clear of the blades. Record 10 seconds of its hum near it with Audacity or the phyphox app, and plot the spectrum with a Hann window. Find the strongest low peaks. If the fan has n blades, the blade-pass frequency is n × running speed; work out the running speed in rpm. In the U.S., look also for 60 or 120 Hz hum from the motor. Write a three-line report: finding, evidence, what you would watch for. Never open the fan or touch it while it runs.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: "ep302-10",
    title: "On the job: will the part run too hot?",
    minutes: 13,
    goals: [
      "Decide with the Biot number whether a part warms as one lump",
      "Find a part's warm-up time constant and steady temperature",
      "Check a simulation against a hand calculation and say the margin",
    ],
    steps: [
      {
        say: "Second case. An electronics team is putting a 10 W power chip on an aluminum heat sink inside a box. The rating says: keep it below 85 °C.",
        board: {
          title: "EP 302 · Lesson 10: Too hot?",
          lines: [
            "The case: a 10 W chip, an 85 °C limit",
            "Lump or not? The Biot number",
            "Steady temperature: thermal resistance",
            "Warm-up: the time constant",
          ],
        },
      },
      { say: "The manager asks two questions. Will it stay under 85 °C on a hot day? And how long after power-on until it reaches its final temperature?" },
      { say: "Lesson 2 gave you the full heat equation. But first ask whether you need it." },
      { say: "If heat spreads inside the part much faster than it leaves the surface, the part warms evenly, all at one temperature." },
      {
        say: "The Biot number compares the two. Below about 0.1, the part is one lump at one temperature, and the heat equation shrinks to a single decay.",
        board: {
          title: "The lumped model",
          lines: [
            "Bi = h L_c / k,   L_c = volume / surface area",
            "Bi < 0.1: one temperature for the whole part",
            "T − T_final = (T₀ − T_final) e^(−t/τ)",
            "τ = ρ c V / (h A)",
          ],
        },
      },
      {
        check: {
          ask: "An aluminum sink has h = 25 W/m²K, L_c = 0.005 m and k = 167 W/mK. Can it be treated as one lump?",
          replies: ["No, Bi is far above 0.1", "Yes, Bi is about 0.0007", "Only if it is painted", "Only once it is hot"],
          right: 1,
          why: "Bi = 25 × 0.005 / 167 = 0.00075. Heat spreads through aluminum hundreds of times faster than air carries it away, so the whole sink sits at one temperature.",
        },
      },
      {
        solve: {
          title: "Warm-up time of the heat sink",
          prompt: "The sink is aluminum: ρ = 2700 kg/m³, c = 900 J/kgK, with V/A = 0.005 m, and h = 25 W/m²K. Using τ = ρc(V/A)/h, find its time constant in seconds.",
          answer: 486,
          tolerance: 3,
          unit: "s",
          hints: [
            "ρc = 2700 × 900 = 2.43 × 10⁶ J/m³K.",
            "2.43e6 × 0.005 / 25.",
          ],
          solution: "τ = 2700 × 900 × 0.005 / 25 = 12,150 / 25 = 486 s, about 8 minutes. It is within 1% of its final temperature after about 5τ, roughly 40 minutes.",
          after: "So a 5-minute test run would read low. Tell the team to wait 40 minutes before they trust a temperature.",
        },
      },
      {
        say: "Now the steady temperature. Heat flow is like current: the chip's watts flow through thermal resistances, each in kelvin per watt, out to the air.",
        board: {
          title: "Thermal resistance",
          lines: [
            "T_chip = T_ambient + P × R_total",
            "R_total = R_junction-case + R_paste + R_sink-air",
            "Values come from the datasheets",
            "Design for the hottest ambient, not the room",
          ],
        },
      },
      {
        solve: {
          title: "The chip on a hot day",
          prompt: "The chip dissipates P = 10 W. The total thermal resistance to the air is 4.0 K/W. Inside the box on a hot day the air is 35 °C. What is the chip's steady temperature, in °C?",
          answer: 75,
          tolerance: 0.5,
          unit: "°C",
          hints: [
            "The rise above ambient is P × R.",
            "10 × 4.0 = 40 K above 35 °C.",
          ],
          solution: "T = 35 + 10 × 4.0 = 75 °C. The limit is 85 °C, so the margin is 10 K. If the fan fails and R rises to 5.5 K/W, T = 90 °C: over the limit.",
          after: "Always say the margin and what eats it. A number without a margin is not an engineering answer.",
        },
      },
      { say: "For a real box, teams run finite-element software such as ANSYS, COMSOL, or the open-source Elmer. It solves the heat equation you met, on a mesh." },
      { say: "Never trust such a model alone. Check it against a hand calculation like ours, and refine the mesh until the answer stops changing." },
      {
        check: {
          ask: "The FEM model says 52 °C. Your hand calculation says 75 °C. What do you do?",
          replies: ["Report 52 °C, the computer is more exact", "Average them and report 63 °C", "Find out why they differ before reporting either", "Report 75 °C and ignore the model"],
          right: 2,
          why: "A 23 K gap means one of them is wrong: a missing resistance, a wrong h, a bad mesh or a units slip. Find the cause. Then report the number you can defend.",
        },
      },
      { say: "In this case the gap was a units slip: the model's sink was entered in millimeters where meters were meant. It happens to everyone." },
      { say: "Ethics matter here. Shaving a margin to make a schedule can start a fire. If the numbers say a part runs too hot, you say so in writing, plainly." },
      {
        say: "Your email to the manager: the answer first, then the margin, the risk, and what you recommend. Two short paragraphs.",
        board: {
          title: "The answer, in an email",
          lines: [
            "Steady state: 75 °C at 35 °C ambient (limit 85 °C)",
            "Margin 10 K; lost if the fan fails (90 °C)",
            "Warm-up: about 40 minutes to settle",
            "Recommend: a fan alarm or a larger sink",
          ],
        },
      },
      {
        note: {
          prompt: "Write the four lines of a thermal answer in your own words: what you found, the margin, the risk, what you recommend.",
          example: "75 °C steady; 10 K under the limit; a fan failure takes it over; add a fan alarm.",
        },
      },
      { pause: PAUSE },
      { say: "Next case: a design review where the only question is whether a control loop is stable. Poles again, with a magnet." },
    ],
    recap: [
      "The Biot number Bi = hL_c/k says if a part warms as one lump. Below 0.1 it does, with τ = ρc(V/A)/h.",
      "Steady temperature is ambient plus power times total thermal resistance. Design for the hottest ambient.",
      "Check simulation against a hand calculation and a refined mesh; find the cause of any gap before you report.",
      "Report the answer, the margin, the risk and the recommendation. A margin you hide is a safety problem.",
    ],
    words: [
      { term: "Biot number", means: "hL/k: whether heat leaves a body faster than it spreads through it" },
      { term: "lumped model", means: "a body treated as one temperature, decaying with one time constant" },
      { term: "thermal resistance", means: "temperature rise per watt of heat flow, in K/W" },
      { term: "finite-element method (FEM)", means: "solving a field equation on a mesh of small pieces" },
      { term: "margin", means: "how far a design sits from its limit" },
      { term: "mesh convergence", means: "refining the mesh until the answer stops changing" },
    ],
    homework: {
      deed: "Measure a mug's cooling time constant and fit the lumped model",
      how: "Pour hot tap water (not boiling) into a mug, put a kitchen thermometer in it, and record the temperature and the room's every 2 minutes for 40 minutes. In a spreadsheet, plot ln(T − T_room) against time. The slope is −1/τ. Write down τ, predict when the water reaches 5 °C above the room, and check it with one more reading. Handle hot water with care.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: "ep302-11",
    title: "On the job: poles in a design review",
    minutes: 14,
    goals: [
      "Turn a pair of poles into damping, settling time and overshoot",
      "See feedback move an unstable pole into the left half plane",
      "Present a stability result at a design review",
    ],
    steps: [
      {
        say: "Third case. A drone company's camera gimbal wobbles when the drone turns. You are asked to the design review.",
        board: {
          title: "EP 302 · Lesson 11: The design review",
          lines: [
            "The case: a wobbling camera gimbal",
            "Poles → damping ratio and natural frequency",
            "Settling time and overshoot",
            "Feedback moves poles",
          ],
        },
      },
      { say: "Your one job there: say whether the control loop is stable, and how well it behaves." },
      {
        say: "The controls engineer modeled the loop in MATLAB, or in Python with the free python-control package. Its poles are −4 ± 8i per second.",
        board: {
          title: "The gimbal's loop",
          lines: [
            "Model: MATLAB, or Python's python-control",
            "Poles: s = −4 ± 8i  (per second)",
            "Real part −4: it settles",
            "Imaginary part 8: it rings at about 1.3 Hz",
          ],
        },
      },
      { say: "8 rad/s divided by 2π is about 1.3 Hz. That is the wobble the pilots see on the video." },
      { say: "From Lesson 7 you can read them at once: the real part is negative, so it settles. The imaginary part is not zero, so it rings while it settles." },
      {
        say: "Engineers name a pole pair by two numbers. ω_n is its distance from the origin. ζ, the damping ratio, is the real part's share of that distance.",
        board: {
          title: "Reading a pole pair  s = −σ ± iω_d",
          lines: [
            "ω_n = √(σ² + ω_d²),   ζ = σ / ω_n",
            "Settling time (to 2%) ≈ 4 / σ",
            "Overshoot = exp(−πζ / √(1 − ζ²))",
            "ζ ≈ 0.7: brisk with little overshoot",
          ],
        },
      },
      {
        solve: {
          title: "How long the gimbal rings",
          prompt: "The gimbal loop's poles are at s = −4 ± 8i per second. Using settling time ≈ 4/σ, where σ is the size of the real part, how many seconds does it take to settle to within 2%?",
          answer: 1,
          tolerance: 0.02,
          unit: "s",
          hints: [
            "σ is the size of the real part: 4 per second.",
            "4 / 4.",
          ],
          solution: "σ = 4 s⁻¹, so settling ≈ 4/4 = 1.0 s. Also ω_n = √(16 + 64) = 8.94 rad/s and ζ = 4/8.94 = 0.447.",
          after: "A full second of wobble after every turn. On video that is very visible.",
        },
      },
      {
        solve: {
          title: "How far it overshoots",
          prompt: "With ζ = 0.447, the overshoot is exp(−πζ/√(1 − ζ²)). What percent does the gimbal overshoot a step in angle?",
          answer: 20.8,
          tolerance: 0.3,
          unit: "%",
          hints: [
            "√(1 − 0.447²) = √0.800 = 0.894.",
            "π × 0.447 / 0.894 = 1.571. e^(−1.571) = 0.208.",
          ],
          solution: "√(1 − 0.2) = 0.894. πζ/0.894 = 1.571. e^(−1.571) = 0.208, so 20.8% overshoot. Raising ζ to 0.7 would cut it to 4.6%.",
          after: "20% overshoot and a second to settle. Your recommendation writes itself: more damping.",
        },
      },
      {
        check: {
          ask: "The team raises the loop's damping so the poles move to −6 ± 6i. What changes?",
          replies: ["It settles slower with more overshoot", "It goes unstable", "It settles faster with less overshoot", "Nothing; ω_n is the same"],
          right: 2,
          why: "σ rises from 4 to 6, so settling drops to about 0.67 s. ζ = 6/√72 = 0.71, so overshoot falls to about 4%. Moving the poles left, onto the 45° lines, does both.",
        },
      },
      {
        lab: {
          title: "Feedback that holds a ball in the air",
          at: 0,
          intro: "Come to the demonstration table. An electromagnet hangs over a steel ball. A light beam and a photodiode see how high the ball sits.",
          steps: [
            {
              do: "Switch the magnet on with the feedback off",
              ask: "The current is set so the pull just balances gravity. What happens?",
              replies: ["The ball hangs still", "It falls or jumps to the magnet", "It floats slowly upward"],
              right: 1,
              why: "Closer means stronger pull, so any nudge grows. The open loop has a pole in the right half plane: unstable. Without feedback the balance cannot hold.",
            },
            { do: "Turn on feedback with low gain", see: "The ball hangs, but bobs up and down about 5 times a second, slowly dying away. The poles are now left of the axis, but only just." },
            { do: "Add derivative action (react to the ball's speed)", see: "The bobbing stops in a few swings. The laptop's step-response plot shows about 5% overshoot." },
            {
              do: "Push the derivative gain much too high",
              ask: "A harsh buzz starts. What is the likeliest cause?",
              replies: ["Sensor noise amplified by the derivative", "The ball got heavier", "The magnet ran out of current"],
              right: 0,
              why: "A derivative magnifies fast changes, and noise is all fast change. Real loops filter the derivative for this reason. More gain is not always more control.",
            },
          ],
          record: "In your notebook: what the feedback did to the pole that made the ball fall.",
          after: "Feedback moved an unstable pole into the left half plane. Every drone, cruise control and hard drive does this thousands of times a second.",
        },
      },
      { say: "So feedback can do more than tune a stable system. It can hold one that would fall by itself, as long as it reacts fast enough." },
      { say: "Safety-critical loops have standards. Cars follow ISO 26262; industrial safety systems, IEC 61508. They ask for margins, tests, and a written trail." },
      { say: "One margin the review will ask about is phase margin: how far the loop is from bursting into oscillation, read off a Bode plot." },
      { say: "A phase margin of forty-five degrees or more is a common target. Less, and small changes in the hardware can tip the loop into ringing." },
      {
        say: "At the review, show one slide: the pole map before and after, the two numbers that matter, and the recommendation. Say what you did not test.",
        board: {
          title: "The review slide",
          lines: [
            "Before: poles −4 ± 8i, ζ 0.45, 1.0 s, 21% overshoot",
            "After: poles −6 ± 6i, ζ 0.71, 0.7 s, 4% overshoot",
            "Recommend: adopt the new gains",
            "Not yet tested: wind gusts, a low battery",
          ],
        },
      },
      {
        check: {
          ask: "Your model says the new design is stable, but it has not been flown. What belongs on the slide?",
          replies: ["Only the good numbers", "The numbers, and plainly what has not been tested", "Nothing until it has flown", "A guess at the flight results"],
          right: 1,
          why: "A review exists to catch what is missing. Saying what you did not test lets the team plan the flight test and keeps the decision honest.",
        },
      },
      {
        explain: {
          ask: "Explain to a product manager, with no equations, why moving the poles to the left made the camera steadier.",
          look: ["poles", "left", "die", "faster", "overshoot"],
          model: "Each pole is a way the gimbal can move after a bump. Further left means that motion dies out faster, and a better angle means less swinging past the target first.",
        },
      },
      { pause: PAUSE },
      { say: "Last case of the unit: you hand over a simulation result. How do you show others, and yourself, that the number can be trusted?" },
    ],
    recap: [
      "A pole pair −σ ± iω_d gives ω_n = √(σ² + ω_d²) and ζ = σ/ω_n. Settling ≈ 4/σ; overshoot = exp(−πζ/√(1 − ζ²)).",
      "Feedback moves poles. It can hold an unstable system, like a ball under a magnet, but too much derivative gain amplifies noise.",
      "Safety-critical loops follow standards such as ISO 26262 and IEC 61508, with margins like phase margin.",
      "At a review, show before and after, the numbers that matter, the recommendation, and what was not tested.",
    ],
    words: [
      { term: "damping ratio ζ", means: "how quickly oscillations die compared with how fast they swing" },
      { term: "natural frequency ω_n", means: "a pole pair's distance from the origin, in rad/s" },
      { term: "settling time", means: "how long a response takes to stay within 2% of its final value" },
      { term: "overshoot", means: "how far a response swings past its target, as a percent" },
      { term: "feedback", means: "using a measurement of the output to adjust the input" },
      { term: "phase margin", means: "how far a loop is from oscillating, read off a Bode plot" },
    ],
    homework: {
      deed: "Simulate a feedback loop and tune it to 5% overshoot",
      how: "In a free tool (a spreadsheet, or Python with Google Colab), simulate x'' + 2ζω x' + ω² x = ω² with x(0) = 0, x'(0) = 0, ω = 5, using small Euler or RK4 steps to t = 3 s. Plot it for ζ = 0.2, 0.45 and 0.7. Read each overshoot and settling time from the plot and compare them with exp(−πζ/√(1 − ζ²)) and 4/(ζω). Make a one-slide summary like the review slide.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: "ep302-12",
    title: "On the job: a simulation result you can defend",
    minutes: 14,
    goals: [
      "Run a convergence study and find the observed order",
      "Improve an answer by Richardson extrapolation",
      "Write a result with its uncertainty for someone who must act on it",
    ],
    steps: [
      {
        say: "Fourth case. A structures team ran your simulation of a bracket. The manager asks: is 41.2 MPa the real peak stress, and how sure are you?",
        board: {
          title: "EP 302 · Lesson 12: A number you can defend",
          lines: [
            "Verification: are we solving the equations right?",
            "Validation: are they the right equations?",
            "Convergence and the observed order",
            "Richardson, and how to report uncertainty",
          ],
        },
      },
      { say: "Two words everyone in the trade uses. Verification asks whether the code solves its equations correctly." },
      { say: "Validation asks whether those equations match reality. You need both, and verification comes first." },
      { say: "Verification first. Run the same problem at three step sizes, each half the last. Watch how the answer changes." },
      {
        say: "If a method is order p, each halving cuts the error by 2^p. So the ratio of successive differences tells you p, the order you really got.",
        board: {
          title: "A convergence study",
          lines: [
            "Answers A(h), A(h/2), A(h/4)",
            "Ratio = [A(h) − A(h/2)] / [A(h/2) − A(h/4)]",
            "Observed order p = log₂(ratio)",
            "p near the method's order: the code is verified",
          ],
        },
      },
      {
        solve: {
          title: "The observed order",
          prompt: "A simulation gives 1.0400 at step h, 1.0100 at h/2 and 1.0025 at h/4. Using p = log₂ of [A(h) − A(h/2)] / [A(h/2) − A(h/4)], what order p did it achieve?",
          answer: 2,
          tolerance: 0.05,
          hints: [
            "The differences are 0.0300 and 0.0075.",
            "Their ratio is 4, and log₂ 4 = 2.",
          ],
          solution: "0.0300/0.0075 = 4, so p = log₂ 4 = 2. The method is second-order, as it was built to be. Had p come out 1, there would be a bug or a rough spot in the problem.",
          after: "A second-order method showing second order. That one ratio is the cheapest bug test there is.",
        },
      },
      {
        say: "Knowing p, you can do better than your best run. Richardson extrapolation combines two runs to cancel the leading error.",
        board: {
          title: "Richardson extrapolation",
          lines: [
            "A* = [2^p A(h/2) − A(h)] / (2^p − 1)",
            "Second order (p = 2): A* = [4A(h/2) − A(h)] / 3",
            "Error estimate ≈ |A* − A(h/2)|",
            "Basis of the Grid Convergence Index",
          ],
        },
      },
      {
        solve: {
          title: "One better answer from two runs",
          prompt: "With p = 2, A(h) = 1.0400 and A(h/2) = 1.0100, use A* = [4A(h/2) − A(h)]/3 to estimate the converged answer, to four decimals.",
          answer: 1,
          tolerance: 0.0002,
          accept: ["1.0000"],
          hints: [
            "4 × 1.0100 = 4.0400.",
            "(4.0400 − 1.0400) / 3.",
          ],
          solution: "A* = (4.0400 − 1.0400)/3 = 3.0000/3 = 1.0000. The run at h/4 gave 1.0025, and its error estimate from Richardson is 0.0025. The extrapolated value beats even that run.",
          after: "Two cheap runs beat one expensive one. Engineers in fluid and heat work report this as a Grid Convergence Index.",
        },
      },
      {
        check: {
          ask: "Your convergence study shows p = 0.8 for a method meant to be second-order. What is the likeliest meaning?",
          replies: ["The answer is very accurate", "Something is wrong: a bug, a sharp corner, or steps not yet small", "Second order is impossible", "Report it as second order anyway"],
          right: 1,
          why: "The observed order should match the method's. A lower one means a bug, a singularity such as a sharp corner, or steps still too coarse. Find out before you trust any value.",
        },
      },
      {
        say: "Then validation: compare with a real test. A strain gauge on a real bracket reads 39 ± 2 MPa; the model says 41.2.",
        board: {
          title: "Validation",
          lines: [
            "Model: 41.2 ± 1.5 MPa (mesh error included)",
            "Test: strain gauge, 39 ± 2 MPa",
            "Gap 2.2 MPa; combined uncertainty about 2.5",
            "They agree within the uncertainty",
          ],
        },
      },
      {
        check: {
          ask: "The model says 41.2 ± 1.5 MPa and the test reads 39 ± 2 MPa. What do you conclude?",
          replies: ["The model is wrong by 2.2 MPa", "They agree within their uncertainties", "The test is wrong", "Nothing can be said"],
          right: 1,
          why: "Independent uncertainties combine as √(1.5² + 2²) = 2.5 MPa. The gap, 2.2 MPa, is inside that, so the two agree. Neither one is shown wrong.",
        },
      },
      { say: "If they had not agreed, you would look for what the model leaves out: a bolt's preload, the real weld, a load that was not quite as drawn." },
      { say: "Keep the work reproducible: the code in git, the inputs saved, the versions written down. A colleague must be able to get your number again next year." },
      { say: "Standards exist for this. ASME V&V 20 covers verification and validation in fluid flow and heat transfer. Many companies have their own checklists." },
      { say: "The honest report says the number, the uncertainty, how you know, and what it does not cover. Never write that a simulation proves a design is safe." },
      {
        code: {
          title: "Report a result with its uncertainty",
          kind: "write",
          prompt: "Rewrite this note as a short email to the manager: the peak stress with its uncertainty, how you checked it, and one thing the model does not cover. Use real numbers from the lesson.",
          starter: "The simulation proves the bracket is fine. Stress is 41.2.",
          tests: [
            { name: "70 to 150 words", words: [70, 150] },
            { name: "Four to eight sentences", sentences: [4, 8] },
            { name: "Gives an uncertainty (± or plus or minus)", uses: "±|plus or minus", flags: "i" },
            { name: "Says how it was checked (converge or test)", uses: "converg|test|gauge", flags: "i" },
            { name: "Names a limit (does not, not cover or not include)", uses: "does not|doesn't|not cover|not include", flags: "i" },
            { name: "Does not claim proof", lacks: "\\bprove", flags: "i" },
          ],
          hints: [
            "Start with the answer: the peak stress and its ± in MPa.",
            "Then one sentence on the convergence study, one on the strain-gauge test, and one on what the model leaves out, such as fatigue or a weld.",
          ],
          solution: "Hi Dana,\n\nThe peak stress in the bracket is 41.2 ± 1.5 MPa at the inside corner. I ran the model at three mesh sizes and it converged at second order, so the mesh error is under 1 MPa. A strain gauge on the test bracket read 39 ± 2 MPa, which agrees within the uncertainty. The model does not cover fatigue under repeated loads or the weld at the base, so those still need a separate check. I recommend we keep the current design and add a fatigue test before release.\n\nBest,\nSam",
          review: "Look for the number with its uncertainty first, how it was checked, a plain limit, and no claim of proof.",
          after: "Number, uncertainty, evidence, limits, recommendation. That is a result someone can act on.",
        },
      },
      {
        note: {
          prompt: "Write the difference between verification and validation in one sentence each, with an example of each from this lesson.",
          example: "Verification: the convergence study showed p = 2. Validation: the strain gauge read 39 ± 2 MPa.",
        },
      },
      { pause: PAUSE },
      { say: "That closes the cases. Next unit, the work is yours: one real project, measured, modeled and shown, from your own life." },
    ],
    recap: [
      "Verification asks if the equations are solved right; validation asks if they are the right equations, by comparison with a real test.",
      "Three runs at halving steps give the observed order p = log₂ of the ratio of differences. It should match the method's order.",
      "Richardson extrapolation, A* = [2^p A(h/2) − A(h)]/(2^p − 1), beats your best run and estimates its error.",
      "Report the number, its uncertainty, how you know and what it leaves out. A simulation never proves a design safe.",
    ],
    words: [
      { term: "verification", means: "checking that a code solves its equations correctly" },
      { term: "validation", means: "checking that the model's equations match real measurements" },
      { term: "observed order", means: "the rate of convergence actually seen when the step is halved" },
      { term: "Richardson extrapolation", means: "combining two step sizes to cancel the leading error" },
      { term: "Grid Convergence Index", means: "a standard way to report mesh-error uncertainty, built on Richardson" },
      { term: "reproducibility", means: "being able to get the same result again from saved code and inputs" },
    ],
    homework: {
      deed: "Run a convergence study on a known integral and report it",
      how: "In a spreadsheet, estimate the integral of sin x from 0 to π (the exact answer is 2) with the midpoint rule using 4, 8 and 16 strips. Compute the observed order from the three answers and a Richardson estimate from the last two. Then write a four-sentence report: the number, its uncertainty, how you checked it, and what the method would not handle well, such as a function with a jump.",
    },
  },
  // ═════════════════════════════════════════════ Unit 4 · Your Project (lessons 13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: "ep302-13",
    title: "Your project: plan a measured and modeled signal",
    minutes: 13,
    goals: [
      "Choose an object whose ringing you can predict and measure",
      "Write a prediction with numbers before you measure",
      "Plan the method, the risks and what will count as success",
    ],
    steps: [
      {
        say: "This unit is one project of your own, over four lessons: plan it, do it, check and improve it, then finish and show it.",
        board: {
          title: "EP 302 · Lesson 13: Plan your project",
          lines: [
            "The project: make something ring, predict it, measure it",
            "13 plan · 14 do · 15 check · 16 show",
            "Tools: a phone or laptop, free software, a spreadsheet",
            "Today: the object, the prediction, the plan",
          ],
        },
      },
      { say: "The project uses the whole class. A ringing object is a wave equation with boundaries, and its modes come from separation of variables." },
      { say: "Your recording is sampled data, and its spectrum is an FFT with bins and a window. Your error bar is Unit 3's honest number." },
      { say: "The best projects are small and finished. One object, measured well, beats three measured badly." },
      { say: "Pick something you own that rings for at least half a second when tapped: a metal rod or tube, a wind chime, a long ruler, a guitar or ukulele string." },
      {
        say: "Each object has a prediction you can write down before you measure. That is the heart of the project: theory first, then the test.",
        board: {
          title: "What theory predicts",
          lines: [
            "A string: fₙ = n f₁, whole-number harmonics",
            "A rod tapped on its end: f = n c / (2L), c = √(E/ρ)",
            "A free bar or tube, bending: 1 : 2.756 : 5.404",
            "Hang a bar at 0.224 L from each end to free mode 1",
            "A ruler clamped at one end: 1 : 6.267 : 17.55",
          ],
        },
      },
      {
        say: "The bending ratios come from separation of variables too, with a fourth-order equation and free ends.",
        board: {
          title: "Where 2.756 comes from",
          lines: [
            "Bending: EI ∂⁴u/∂x⁴ + ρA ∂²u/∂t² = 0",
            "Free ends: no bending moment, no shear force",
            "Modes: βL = 4.730, 7.853, 10.996, …",
            "f ∝ (βL)²:  1 : 2.756 : 5.404",
          ],
        },
      },
      { say: "The roots 4.730, 7.853 and 10.996 are found numerically, by Newton's method from Lesson 4. Square them and divide, and you have the ratios." },
      {
        check: {
          ask: "Why is a free bar's second bending mode 2.756 times its first, and not twice it like a string's?",
          replies: ["A bar's equation and free ends give different modes than a string's", "The bar is heavier", "The microphone is wrong", "Bars have no modes"],
          right: 0,
          why: "A bending bar obeys a fourth-order equation, and its free ends set different conditions. Its modes go as (4.730)², (7.853)²… so their ratios are not whole numbers.",
        },
      },
      {
        solve: {
          title: "Predict the second mode",
          prompt: "You tap a free aluminum bar and expect its first bending mode near 500 Hz. Using the ratio 2.756, where should its second bending mode be, in hertz?",
          answer: 1378,
          tolerance: 3,
          unit: "Hz",
          hints: [
            "Multiply the first mode by the ratio.",
            "500 × 2.756.",
          ],
          solution: "f₂ = 2.756 × 500 = 1378 Hz. The third would be 5.404 × 500 = 2702 Hz. Write these down now: a prediction made after the measurement is no test at all.",
          after: "Three numbers on paper before you strike the bar. That is what makes it an experiment.",
        },
      },
      {
        solve: {
          title: "A rod tapped on its end",
          prompt: "An aluminum rod 1.00 m long is held at its middle and tapped on one end. The speed of sound along it is c = 5050 m/s. Using f = c/(2L), what is its lowest ringing frequency in hertz?",
          answer: 2525,
          tolerance: 10,
          unit: "Hz",
          hints: [
            "2L = 2.00 m.",
            "5050 / 2.00.",
          ],
          solution: "f = 5050 / 2.00 = 2525 Hz. Held at the middle, the middle must be a node, so only odd harmonics ring: 2525, 7575 Hz and so on.",
          after: "The rod's pitch tells you the speed of sound in the metal, and from that its stiffness. That is a real way to test materials.",
        },
      },
      {
        lab: {
          title: "A bar on two threads",
          at: 0,
          intro: "Come to the demonstration table. An aluminum bar hangs from two threads, and a laptop's microphone is listening. Here is your project in small.",
          steps: [
            { do: "Hang the bar at 0.224 L from each end and tap it", see: "A clear, long ring. The spectrum shows strong peaks at 512, 1409 and 2766 Hz." },
            {
              do: "Divide the second peak by the first",
              ask: "What ratio do you get, and does it match the theory?",
              replies: ["2.75, close to 2.756", "2.00, like a string", "3.00, an odd harmonic"],
              right: 0,
              why: "1409 / 512 = 2.752, within 0.2% of 2.756. The third: 2766 / 512 = 5.40, against 5.404. The bar obeys its equation.",
            },
            { do: "Move the threads to the bar's ends and tap again", see: "The first mode dies in a moment and sounds dull. The threads now hold it where it moves most, and they soak up its energy." },
            { do: "Tap with a hard key, then with a rubber eraser", see: "The key brings out high modes; the eraser, mostly the first. A short, sharp tap holds more high frequencies: narrow in time, wide in frequency." },
          ],
          record: "In your notebook: where you will support your own object, and why.",
          after: "Support at the nodes, tap the same way each time, and write the prediction first. That is your plan.",
        },
      },
      {
        say: "Now the plan itself, on one page. Write it before you record anything.",
        board: {
          title: "The one-page plan",
          lines: [
            "Question: do my object's modes match the theory?",
            "Prediction: the numbers, written down first",
            "Method: support, tap, record, FFT, repeat 5 times",
            "Success: measured ratios within 2% of predicted",
            "Risks: noise, bin width, an unknown alloy",
          ],
        },
      },
      { say: "Set the success line before you measure, not after. Within 2% of the predicted ratios is a fair line for a phone's microphone." },
      {
        check: {
          ask: "Why set the success line in the plan, before any data?",
          replies: ["So you cannot move it to fit whatever you measure", "Because data are always wrong", "Plans must have five lines", "It makes the FFT faster"],
          right: 0,
          why: "A line drawn after the data can always be drawn to pass. Set in advance, it makes the test honest. Scientists call this preregistration.",
        },
      },
      { say: "Keep it safe: no power tools, no cutting metal, nothing heavy overhead. A tube you already own, hung from string, is plenty." },
      {
        note: {
          prompt: "Name your object, how you will support it, and the frequencies or ratios you predict for its first three modes.",
          example: "A 60 cm aluminum chime tube, hung at 13.4 cm from the top; bending ratios 1 : 2.756 : 5.404.",
        },
      },
      { pause: PAUSE },
      { say: "Next time you record it, find its peaks, and log every number in a table you will be glad of later." },
    ],
    recap: [
      "The project: make an object ring, predict its modes with this class's math, measure them with an FFT, and compare.",
      "A string's modes are whole-number harmonics; a free bar bends at 1 : 2.756 : 5.404; a rod tapped on its end rings at c/(2L).",
      "Write the prediction before measuring. A prediction made afterward tests nothing.",
      "Support the object at its nodes, tap it the same way, and plan to repeat each measurement five times.",
    ],
    words: [
      { term: "prediction", means: "a number from theory, written down before the measurement" },
      { term: "free-free bar", means: "a bar with both ends free; its bending modes go 1 : 2.756 : 5.404" },
      { term: "support point", means: "where an object is held; at a mode's node it does not damp that mode" },
      { term: "speed of sound in a solid", means: "√(E/ρ) for waves along a rod; about 5050 m/s in aluminum" },
      { term: "success criterion", means: "the result that will count as the theory confirmed, set in advance" },
    ],
    homework: {
      deed: "Write your project's one-page plan with its predictions",
      how: "Choose your object: a metal tube or rod, a wind chime, a long ruler clamped to a table, or a guitar or ukulele string. Measure its length (and its width or diameter if a bar). On one page write the question, your predicted frequencies or ratios for three modes, how you will support and tap it, how you will record it, your success criterion and the risks. Keep it with your notes. Use no power tools and cut nothing.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: "ep302-14",
    title: "Your project: record it and find the peaks",
    minutes: 13,
    goals: [
      "Record a clean ring with sensible settings",
      "Read peak frequencies from an FFT and sharpen them past one bin",
      "Keep a data log another person could follow",
    ],
    steps: [
      {
        say: "Today you do the measurement. Bring your object, a phone or laptop, and your plan.",
        board: {
          title: "EP 302 · Lesson 14: Record and measure",
          lines: [
            "Record: quiet room, close mic, 44.1 kHz",
            "Tap the same way, five times",
            "FFT with a Hann window",
            "Read the peaks, sharpen them, log them",
          ],
        },
      },
      { say: "Use free tools you trust. Audacity on a computer: Analyze, then Plot Spectrum. Or the phyphox app on a phone, made by a university physics department." },
      { say: "Record in a quiet room with the microphone close. Leave a second of silence, tap once, and let the ring die away before the next tap." },
      { say: "Save each take as its own file with a plain name: rod_take1.wav and so on. Write the date, the support points and the tapper in your log." },
      {
        say: "Before you read any peak, know your bin width. Audacity's FFT size sets it: the sample rate divided by the size.",
        board: {
          title: "How fine is your spectrum?",
          lines: [
            "Bin width = sample rate / FFT size",
            "44,100 Hz / 8192 = 5.38 Hz",
            "44,100 Hz / 65,536 = 0.67 Hz (needs 1.5 s of ring)",
            "Hann window: narrow peaks, low skirts",
          ],
        },
      },
      {
        solve: {
          title: "The bin width you will work with",
          prompt: "You record at 44,100 samples per second and set Audacity's Plot Spectrum size to 8192. What is the width of one frequency bin, in hertz?",
          answer: 5.38,
          tolerance: 0.02,
          unit: "Hz",
          hints: [
            "Bin width = sample rate / FFT size.",
            "44,100 / 8192.",
          ],
          solution: "44,100 / 8192 = 5.383 Hz. Reading a peak off the nearest bin is good to about ±2.7 Hz. For a 1378 Hz mode that is ±0.2%, close to your 2% success line.",
          after: "Know your resolution before you claim a result. Otherwise you are reading the grid, not the bar.",
        },
      },
      { say: "You can do better than one bin. Take the tallest bin and its two neighbors, and fit a parabola through them. Its top sits between the bins." },
      {
        say: "With the three heights α, β, γ in decibels, the true peak lies p bins from the middle one. This is standard in audio and instrument software.",
        board: {
          title: "Sharpening a peak",
          lines: [
            "Bins: α (left), β (tallest), γ (right), in dB",
            "p = ½ (α − γ) / (α − 2β + γ)",
            "f_peak = f_β + p × bin width",
            "p lies between −½ and +½",
          ],
        },
      },
      {
        solve: {
          title: "A peak between two bins",
          prompt: "Three bins 5.38 Hz apart read α = −30 dB, β = −20 dB, γ = −24 dB, the tallest at 1372.0 Hz. Using p = ½(α − γ)/(α − 2β + γ), what is the sharpened peak frequency in hertz?",
          answer: 1373.15,
          tolerance: 0.1,
          unit: "Hz",
          hints: [
            "α − γ = −6. α − 2β + γ = −30 + 40 − 24 = −14.",
            "p = ½ × (−6)/(−14) = 0.214 bins. Times 5.38 Hz.",
          ],
          solution: "p = 0.5 × (−6)/(−14) = 0.214. Shift = 0.214 × 5.38 = 1.15 Hz, so the peak is at 1372.0 + 1.15 = 1373.15 Hz. The taller right neighbor pulls it right.",
          after: "A tenth of a bin, from three numbers. Tuner and analyzer apps use the same trick.",
        },
      },
      {
        check: {
          ask: "Your peak at 59.9 Hz shows on every take, even when the rod is silent. What is it?",
          replies: ["The rod's first mode", "Hum from the mains power or a device", "Aliasing of a high mode", "Your tap"],
          right: 1,
          why: "A peak present when nothing rings is not the object. Near 60 Hz in the U.S. (50 Hz in much of the world) it is mains hum. Record a silent take to see your background.",
        },
      },
      { say: "Check each peak against your predictions as you go. A peak where none was predicted is a question to answer, not a number to drop." },
      { say: "It may be a twisting mode, a mode of the support string, or the room. Note it in the log either way." },
      { say: "That is why a good log includes a silent take. Anything in it is background, and you leave it out of your results." },
      {
        say: "Put every take in one spreadsheet table, one row a take, one column a mode. The ratios come in a column beside them.",
        board: {
          title: "The data log",
          lines: [
            "Take · f₁ · f₂ · f₃ · f₂/f₁ · f₃/f₁ · notes",
            "1 · 498.3 · 1373.2 · 2690.1 · 2.756 · 5.399 · key tap",
            "Date, support points, FFT size, window",
            "Raw files kept, never edited",
          ],
        },
      },
      {
        check: {
          ask: "Why report the ratio f₂/f₁ and not only f₂?",
          replies: ["Ratios are always bigger", "The ratio tests the theory even if E and ρ are not known exactly", "Spreadsheets need ratios", "f₂ cannot be measured"],
          right: 1,
          why: "The absolute frequency needs the alloy's stiffness and density, which you may not know to 5%. The ratio 2.756 depends only on the shape of the modes, so it is a cleaner test.",
        },
      },
      {
        explain: {
          ask: "In your own words: how do you know a peak in your spectrum belongs to your object and not to the room?",
          look: ["silent", "background", "every take", "tap", "repeat"],
          model: "A real mode appears only after a tap, at the same frequency each take, and fades as the ring dies. Anything in a silent recording is background, like mains hum.",
        },
      },
      { pause: PAUSE },
      { say: "Next time you check what you measured against what you predicted, say how sure you are, and make it better." },
    ],
    recap: [
      "Record in a quiet room, close to the object, one tap per ring, each take its own file, a silent take for the background.",
      "Bin width is sample rate over FFT size: 44,100/8192 = 5.38 Hz. Use a Hann window.",
      "A parabola through the top three bins puts the peak to a fraction of a bin: p = ½(α − γ)/(α − 2β + γ).",
      "Log every take in one table with its ratios, settings and notes, and keep the raw files unedited.",
    ],
    words: [
      { term: "take", means: "one recording of one tap" },
      { term: "FFT size", means: "the number of samples per transform; it sets the bin width" },
      { term: "parabolic interpolation", means: "fitting a parabola through three bins to place a peak between them" },
      { term: "background", means: "what the recording holds when the object is silent" },
      { term: "mains hum", means: "a tone at the power line's frequency, 60 Hz in the U.S., 50 Hz in much of the world" },
      { term: "data log", means: "a table of every measurement with its settings and notes" },
    ],
    homework: {
      deed: "Record five takes of your object and log their peaks",
      how: "Following your plan, record one silent take and five taps of your object with Audacity or phyphox. For each take, plot the spectrum (Hann window, size 8192 or larger) and read the first two or three peaks. Sharpen each with the three-bin parabola. Enter everything in a spreadsheet: take, frequencies, ratios, settings, notes. Save the raw recordings in one folder.",
      link: "https://phyphox.org/",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: "ep302-15",
    title: "Your project: check it, judge the error, improve it",
    minutes: 13,
    goals: [
      "Find the mean and standard error of repeated measurements",
      "Compare measurement with prediction and name the gap's causes",
      "Measure how fast the ring dies and give its Q",
    ],
    steps: [
      {
        say: "Today you check your results, honestly. A number is only as good as the error bar you can put on it.",
        board: {
          title: "EP 302 · Lesson 15: Check and improve",
          lines: [
            "Mean and standard error of five takes",
            "Measured against predicted",
            "Where the gap comes from",
            "The ring's decay and its Q",
          ],
        },
      },
      { say: "Start with your five takes of one mode. They will not agree exactly. The spread tells you how well one take measures it." },
      {
        say: "The mean is your best value. The standard deviation, s, is the spread of one take. The standard error, s/√N, is how well you know the mean.",
        board: {
          title: "Five takes of one mode",
          lines: [
            "Takes: 1376, 1379, 1378, 1381, 1377 Hz",
            "Mean = 1378.2 Hz",
            "s = √[Σ (x − mean)² / (N − 1)] = 1.92 Hz",
            "Standard error = s / √N",
          ],
        },
      },
      {
        solve: {
          title: "The standard error of your mode",
          prompt: "Five takes give 1376, 1379, 1378, 1381 and 1377 Hz, with s = 1.92 Hz. What is the standard error of the mean, s/√5, in hertz?",
          answer: 0.86,
          tolerance: 0.02,
          unit: "Hz",
          hints: [
            "√5 = 2.236.",
            "1.92 / 2.236.",
          ],
          solution: "s/√5 = 1.92/2.236 = 0.86 Hz. So report the mode as 1378.2 ± 0.9 Hz. Twenty takes would halve the error, not quarter it: it falls as 1/√N.",
          after: "1378.2 ± 0.9 Hz. Now your number has a size you can defend.",
        },
      },
      { say: "Keep the two apart. The standard deviation stays about the same with more takes; the standard error shrinks as you add them." },
      { say: "In a spreadsheet, AVERAGE gives the mean and STDEV.S gives s. Divide by SQRT of the count for the standard error." },
      { say: "Now compare. Percent difference is the gap divided by the prediction. Is it inside your success line from the plan? Say so either way." },
      {
        check: {
          ask: "You predicted 1378 Hz and measured 1378.2 ± 0.9 Hz. What do you conclude?",
          replies: ["The prediction is confirmed, within the error", "The prediction failed by 0.2 Hz", "More takes are needed before saying anything", "The theory is exactly right"],
          right: 0,
          why: "The gap, 0.2 Hz, is well inside the 0.9 Hz error bar, and far inside a 2% line. That confirms the prediction at this precision. It never shows a theory exactly right.",
        },
      },
      {
        say: "If the gap is outside the error bar, hunt for the cause. List what could shift the frequency and test the biggest first.",
        board: {
          title: "Where gaps come from",
          lines: [
            "Model: real supports are not perfectly free",
            "Material: the alloy's E and ρ known to a few %",
            "Geometry: length or diameter measured roughly",
            "Measurement: bin width, a weak or noisy peak",
          ],
        },
      },
      { say: "Improve the weakest link. Measure the length with a better tape. Move the supports exactly to the nodes. Use a longer FFT." },
      { say: "Then measure again and compare. Write down what you changed and what it did, even if it did nothing. That is part of the result." },
      {
        check: {
          ask: "Your measured ratio is off by 4%, outside a 0.2% error bar. What should you check first?",
          replies: ["The microphone's brand", "The support points and whether that peak is really a bending mode", "The room's color", "Nothing; average in more takes"],
          right: 1,
          why: "A ratio does not depend on the alloy, so a big miss points to the setup: supports damping or shifting a mode, or a twisting or string mode mistaken for bending.",
        },
      },
      { say: "One more thing to measure: how fast the ring dies. A ring that decays as e^(−t/τ) has a quality factor Q = π f τ." },
      {
        say: "Measure the decay from the recording itself. Read the envelope's height at a few times and fit a straight line to its logarithm.",
        board: {
          title: "Q from a recording",
          lines: [
            "Envelope A(t) = A₀ e^(−t/τ)",
            "ln A against t: a line of slope −1/τ",
            "Q = π f τ",
            "Each mode has its own τ and Q",
          ],
        },
      },
      {
        lab: {
          title: "Timing a ring as it dies",
          at: 1,
          intro: "Come to the optical table. Priya has a tuning fork with a mirror on one tine, a laser and a fast photodiode. The fork rings at 440 Hz.",
          steps: [
            { do: "Strike the fork and watch the photodiode trace", see: "A 440 Hz wave whose height shrinks steadily. On a log scale, the peaks fall on a straight line." },
            {
              do: "Read the decay from the log plot",
              ask: "The height falls to 1/e of its start in 2.0 s. What is Q = π f τ?",
              replies: ["About 2760", "About 880", "About 280"],
              right: 0,
              why: "Q = π × 440 × 2.0 = 2765. A high Q means the fork loses little energy each cycle, which is why it rings so long and so pure.",
            },
            { do: "Touch the fork's base to the wooden table and strike again", see: "It is much louder, but dies in under half a second. The table takes its energy away faster: louder means lower Q." },
          ],
          record: "In your notebook: how you will measure your own object's decay time from a recording.",
          after: "Loud or long: an instrument trades one for the other. Your recording's envelope tells you which yours is.",
        },
      },
      {
        solve: {
          title: "The Q of your bar's second mode",
          prompt: "Your bar's 1378 Hz mode decays to 1/e of its height in τ = 0.50 s. What is its quality factor Q = π f τ?",
          answer: 2165,
          tolerance: 5,
          hints: [
            "π × 1378 = 4329.",
            "4329 × 0.50.",
          ],
          solution: "Q = π × 1378 × 0.50 = 2164.6, about 2165. The mode rings about Q/π ≈ 690 cycles before falling to 1/e: the same as f × τ.",
          after: "A Q in the thousands. Aluminum rings well; a wooden bar would show a Q nearer 100.",
        },
      },
      {
        explain: {
          ask: "In your own words: why are five takes better than one, and why does the error of the mean fall only as 1/√N?",
          look: ["spread", "average", "random", "√N", "error"],
          model: "One take has random error, so it could be high or low. Averaging lets the errors partly cancel. They cancel at random, so the error shrinks as 1/√N, not 1/N.",
        },
      },
      { pause: PAUSE },
      { say: "Next, the last lesson: write it up, show it, and say it well in an interview." },
    ],
    recap: [
      "The mean is your best value; the standard error s/√N is how well you know it. Report value ± error.",
      "Compare with the prediction as a percent difference, against the success line you set in the plan.",
      "If the gap is outside the error, list the causes, improve the weakest one, and measure again.",
      "A ring decaying as e^(−t/τ) has Q = π f τ. A higher Q rings longer; a louder coupling usually lowers it.",
    ],
    words: [
      { term: "mean", means: "the average of repeated measurements, the best single value" },
      { term: "standard deviation", means: "the spread of single measurements about their mean" },
      { term: "standard error", means: "s/√N: how well the mean is known" },
      { term: "percent difference", means: "the gap between measured and predicted, as a share of the prediction" },
      { term: "quality factor Q", means: "how many cycles a ring lasts: Q = π f τ for an amplitude decay time τ" },
      { term: "envelope", means: "the curve traced by a decaying signal's peaks" },
    ],
    homework: {
      deed: "Compute your results with error bars and improve one weak link",
      how: "In your spreadsheet, compute the mean, STDEV.S and standard error of each mode, and the percent difference from your prediction. Decide whether each is inside your success line. Pick the weakest link (length, supports, FFT size or noise), fix it, record five more takes and recompute. Estimate one mode's decay time from the recording's envelope and give its Q. Write three sentences on what improved.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: "ep302-16",
    title: "Your project: write it up and show it",
    minutes: 14,
    goals: [
      "Write a one-page report with a clear figure and an abstract",
      "Describe the project in a résumé line and an interview answer",
      "Choose what to learn next in applied mathematics",
    ],
    steps: [
      {
        say: "Last lesson. You have a plan, data and an error bar. Today you turn them into something another person can read in two minutes.",
        board: {
          title: "EP 302 · Lesson 16: Finish and show",
          lines: [
            "A one-page report and one good figure",
            "The abstract: the whole project in five sentences",
            "A résumé line and an interview answer",
            "What to learn next",
          ],
        },
      },
      {
        say: "A one-page report has a fixed order. Readers know it, so they find what they need without hunting.",
        board: {
          title: "The one-page report",
          lines: [
            "Title and abstract",
            "Question and prediction (with the theory, briefly)",
            "Method: object, support, recording, FFT settings",
            "Results: a table and one figure, with error bars",
            "Comparison, limits, and what you would do next",
          ],
        },
      },
      { say: "One figure carries most reports. Plot the spectrum with labeled axes and units: frequency in hertz, level in decibels." },
      { say: "Mark the predictions as thin lines and the measured peaks as dots. A reader should see at a glance whether they land together." },
      {
        check: {
          ask: "Your spectrum figure has no axis labels and no units. What is the main problem?",
          replies: ["It looks plain", "A reader cannot tell what was measured or how big it is", "It uses too much ink", "Nothing: experts can guess"],
          right: 1,
          why: "Without labels and units a plot is a picture, not evidence. Frequency in Hz and level in dB let a reader check your numbers against the table.",
        },
      },
      { say: "The abstract comes last, though it is printed first." },
      { say: "In five sentences: the question, the method, the main result with its error, the comparison, and what it means." },
      {
        code: {
          title: "Your project's abstract",
          kind: "write",
          prompt: "Write the abstract for your project (or for the aluminum bar in this unit): the question, the method, the result with its uncertainty and units, how it compared with the prediction, and one limit.",
          starter: "I hit a bar and it made a noise. The FFT was cool. It proves the theory.",
          tests: [
            { name: "60 to 160 words", words: [60, 160] },
            { name: "Four to seven sentences", sentences: [4, 7] },
            { name: "Gives a frequency in Hz", uses: "\\d\\s?Hz" },
            { name: "Gives an uncertainty (± or plus or minus)", uses: "±|plus or minus", flags: "i" },
            { name: "Compares with a prediction", uses: "predict", flags: "i" },
            { name: "Names the method (FFT or spectrum)", uses: "FFT|spectrum|Fourier", flags: "i" },
            { name: "Does not claim proof", lacks: "\\bprove", flags: "i" },
          ],
          hints: [
            "Sentence 1: the question. Sentence 2: what you recorded and how you analyzed it.",
            "Then the result with ±, then the comparison in percent, then one limit such as the unknown alloy.",
          ],
          solution: "I tested whether a free aluminum bar rings at the bending modes predicted by beam theory, in the ratios 1 : 2.756 : 5.404. The bar hung from threads at its nodes and was tapped five times, and each ring was recorded at 44.1 kHz and analyzed with an FFT and a Hann window. The second mode measured 1378.2 ± 0.9 Hz against a predicted 1378 Hz, and the ratio of the first two modes was 2.754 ± 0.003. The measured ratios matched the prediction within 0.1 percent, well inside the 2 percent success line set in advance. The absolute frequencies depend on the alloy's stiffness, which was not measured directly.",
          review: "Look for a clear question, the method with its FFT settings, a result with ± and units, a comparison with the prediction, and an honest limit.",
          after: "Question, method, result, comparison, limit. Any reader can now judge your work in thirty seconds.",
        },
      },
      {
        say: "Show it. Put the report as a PDF and your spreadsheet in a folder you can share, or a public GitHub repository with a short README.",
        board: {
          title: "Showing your work",
          lines: [
            "A PDF report, the spreadsheet, the raw recordings",
            "A README: what it is, how to repeat it",
            "Optional: a two-minute video of the tap and the plot",
            "Résumé: one line, a verb and a number",
          ],
        },
      },
      { say: "A résumé line: \"Predicted and measured an aluminum bar's vibration modes by FFT; within 0.1% of beam theory.\"" },
      { say: "Notice its parts: a strong verb, the method, and a number. A recruiter skims for exactly those three." },
      { say: "In an interview, tell it in four beats, the STAR method: the situation, the task, the action you took, the result." },
      { say: "Then say what went wrong and how you fixed it. That part shows judgment, and it impresses most." },
      {
        check: {
          ask: "An interviewer asks what went wrong in your project. Which answer serves you best?",
          replies: ["Nothing went wrong", "The first supports damped mode 1; I moved them to the nodes and it rang clearly", "The software was bad", "I would rather not say"],
          right: 1,
          why: "A specific problem, its cause and your fix show judgment. Nothing going wrong is not believed, and blaming tools tells them nothing about you.",
        },
      },
      {
        say: "What to learn next depends on where you are headed. Each of these grows straight out of this class.",
        board: {
          title: "Where to go next",
          lines: [
            "Signal processing: filters, windows, the FFT in depth",
            "Numerical analysis: error, stability, solvers",
            "PDEs: more geometries, Green's functions",
            "Python with NumPy and SciPy; free MIT OCW courses",
          ],
        },
      },
      { say: "MIT OpenCourseWare puts whole courses online free, including Gilbert Strang's Computational Science and Engineering." },
      {
        note: {
          prompt: "Write your résumé line for this project and one sentence on what you will learn next and why.",
          example: "Measured a chime tube's modes with FFT analysis, within 0.3% of theory. Next: numerical analysis, for simulation work.",
        },
      },
      { pause: PAUSE },
      { say: "That is EP 302. You can break signals into waves, solve the classic equations, read poles, compute with an honest error bar, and show it. Well done." },
    ],
    recap: [
      "A one-page report: title and abstract, question and prediction, method, results with one labeled figure, comparison and limits.",
      "The abstract gives the question, method, result with uncertainty, comparison and meaning in about five sentences.",
      "Show it as a PDF and spreadsheet or a GitHub repository; a résumé line has a verb, a method and a number.",
      "Next steps: signal processing, numerical analysis, PDEs, and Python with NumPy and SciPy.",
    ],
    words: [
      { term: "abstract", means: "a short summary of a whole report: question, method, result, meaning" },
      { term: "README", means: "the first file in a shared folder or repository, saying what it is and how to repeat it" },
      { term: "error bar", means: "a mark on a figure showing a value's uncertainty" },
      { term: "STAR answer", means: "situation, task, action, result: a way to tell a project in an interview" },
      { term: "reproducible", means: "able to be repeated by someone else from what you shared" },
    ],
    homework: {
      deed: "Finish your project report and share it",
      how: "Write your one-page report in a free document editor: title, abstract, question and prediction, method, a table of results with errors, one labeled spectrum figure with the predictions marked, comparison and limits. Export it as a PDF. Put it with your spreadsheet and raw recordings in one folder or a public GitHub repository with a README. Add your résumé line to your résumé, and send the report to one person who might be interested.",
      link: "https://ocw.mit.edu/",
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
  {
    ask: "You record 4.0 seconds of data at 10,000 samples per second and take its FFT. What are the bin spacing and the highest frequency it can show?",
    replies: ["0.25 Hz and 5000 Hz", "4 Hz and 10,000 Hz", "0.25 Hz and 10,000 Hz", "2500 Hz and 5000 Hz"],
    right: 0,
    why: "Bin spacing is 1/T = 1/4.0 = 0.25 Hz. The highest frequency is the Nyquist frequency, half the sampling rate: 5000 Hz.",
  },
  {
    ask: "A guitar string is plucked exactly one third of the way along its length. Which harmonics are missing from its sound?",
    replies: ["The 2nd, 4th, 6th…", "None of them", "Only the fundamental", "The 3rd, 6th, 9th…"],
    right: 3,
    why: "Modes 3, 6, 9… all have a node at L/3, so a pluck there cannot start them. A mode is excited only if the pluck point moves in it.",
  },
  {
    ask: "A rod has one end held at 20 °C and the other at 80 °C. What is the right first step in solving for its temperature over time?",
    replies: ["Expand the start directly in sines", "Subtract the straight-line steady state, then solve the rest with sines", "Use cosines, since the ends are warm", "Assume it is all at 50 °C"],
    right: 1,
    why: "Sines are zero at both ends; these ends are not. Subtract the steady line from 20 to 80 °C, and what is left is zero at both ends: a decaying sine series.",
  },
  {
    ask: "Euler's method is used on y' = −40y. What is the largest step h that keeps it from blowing up?",
    replies: ["0.5", "0.025", "0.05", "Any h works"],
    right: 2,
    why: "Each step multiplies y by 1 − 40h. That stays between −1 and 1 only while 40h ≤ 2, so h ≤ 0.05. Above it, the answer flips sign and grows.",
  },
  {
    ask: "The explicit scheme for the heat equation runs stably with Δx = 0.02 m and Δt = 1.0 s. You refine to Δx = 0.01 m. What time step keeps it stable?",
    replies: ["1.0 s", "0.5 s", "2.0 s", "0.25 s"],
    right: 3,
    why: "Stability needs αΔt/Δx² ≤ ½. Halving Δx quarters Δx², so Δt must fall by four as well: 1.0 s becomes 0.25 s.",
  },
  {
    ask: "A fan's shaft turns at 1500 rpm. Its vibration spectrum shows one tall peak at 25 Hz and little else. What is the likeliest fault?",
    replies: ["Unbalance, at 1× running speed", "A bearing defect", "Misalignment, at 2× running speed", "Mains hum"],
    right: 0,
    why: "1500 rpm / 60 = 25 Hz, exactly 1× running speed. A strong 1× peak alone is the classic sign of unbalance, a heavy spot going round once per turn.",
  },
  {
    ask: "A part has a Biot number of 0.002. What does that let you do?",
    replies: ["Nothing: you must use a full 3D model", "Ignore heat loss entirely", "Treat it as one lump at one temperature, with a single time constant", "Assume it never warms up"],
    right: 2,
    why: "Bi far below 0.1 means heat spreads inside the part much faster than it leaves. The whole part sits at one temperature, decaying with τ = ρc(V/A)/h.",
  },
  {
    ask: "A control loop's poles are at −2 ± 2i. Roughly what are its damping ratio and its 2% settling time?",
    replies: ["0.5 and 4 s", "0.71 and 2 s", "1.0 and 1 s", "0.25 and 8 s"],
    right: 1,
    why: "ω_n = √(4 + 4) = 2.83 and ζ = 2/2.83 = 0.71. Settling ≈ 4/σ = 4/2 = 2 s. Poles at 45° give about 4% overshoot.",
  },
  {
    ask: "Three runs at steps h, h/2, h/4 give 2.080, 2.020 and 2.005. What order of accuracy did the method show?",
    replies: ["First order", "Third order", "Fourth order", "Second order"],
    right: 3,
    why: "The differences are 0.060 and 0.015, a ratio of 4. log₂ 4 = 2, so the method converges at second order. Richardson then gives (4 × 2.005 − 2.020)/3 = 2.000.",
  },
  {
    ask: "Five takes of a ringing bar's mode have a standard deviation of 3.0 Hz. How many takes would you need to halve the standard error?",
    replies: ["20 takes", "10 takes", "7 takes", "40 takes"],
    right: 0,
    why: "The standard error is s/√N. To halve it, √N must double, so N must grow fourfold: from 5 to 20 takes.",
  },
];
