// EP 303 — Instrumentation & Experimental Physics. Professor Ravi Anantharam, the Prism Room (the
// Beacon Hall, Ironhold). Sensors and noise; amplifiers, filters and the lock-in; vacuum, cold and
// cleanliness; data acquisition, error analysis and a final experiment. Algebra, logs and a
// little circuit theory; every number is one a bench would give. Its stations: 0 the demonstration
// table, 1 the optical table, 2 the laser bench. The shape of a lesson is in ./index.js.

const PAUSE = "Any questions so far? Ask me anything. Hold V to talk, or type it.";

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: "ep303-1",
    title: "Sensors, signals and noise",
    minutes: 14,
    goals: [
      "Choose a sensor by its sensitivity, range and resolution",
      "Name the main noise sources and compute Johnson noise",
      "Use averaging to pull a signal out of random noise",
    ],
    steps: [
      {
        say: "Welcome to Instrumentation. Every discovery began with someone measuring something small. Today: sensors, and the noise that hides what they sense.",
        board: {
          title: "EP 303 · Lesson 1: Sensors and noise",
          lines: [
            "What a sensor does",
            "Sensitivity, range and resolution",
            "Johnson, shot and 1/f noise; hum",
            "Signal-to-noise and averaging",
          ],
        },
      },
      { say: "A sensor, or transducer, turns what you care about into a voltage you can record. A thermocouple turns a temperature difference into millivolts." },
      {
        say: "Know three numbers for any sensor. Sensitivity is output per unit of input. Range is how far it works. Resolution is the smallest step it shows.",
        board: {
          title: "Reading a sensor's datasheet",
          lines: [
            "Sensitivity = output / input   (e.g. 41 μV per kelvin)",
            "Range: the span over which it works",
            "Resolution: the smallest change that shows",
            "Linearity: is output proportional to input?",
          ],
        },
      },
      { say: "Four sensors to remember. Thermocouples for temperature, photodiodes for light, strain gauges for tiny stretch, and Hall probes for magnetic field." },
      { say: "But every output has noise on top. The smallest signal you can detect is the one that matches the noise. So noise decides what you can see." },
      {
        say: "Four kinds of noise matter most. The first two come from the particles themselves, so you can reduce them but never remove them.",
        board: {
          title: "Four noises",
          lines: [
            "Johnson: thermal jiggle of charge in a resistor",
            "   v = √(4 k T R Δf)",
            "Shot: charge comes in lumps:  i = √(2 q I Δf)",
            "1/f (flicker): grows at low frequency; interference: hum",
          ],
        },
      },
      { say: "In Johnson's formula, Δf is the bandwidth you look at, not the signal's frequency. Narrow your bandwidth and the noise falls as its square root." },
      {
        check: {
          ask: "Two independent noise sources of 3 μV and 4 μV rms act on the same signal. What is the total noise?",
          replies: ["7 μV", "1 μV", "5 μV", "12 μV"],
          right: 2,
          why: "Independent random noises add in quadrature: √(3² + 4²) = 5 μV. They do not add straight, because they sometimes cancel, and they never subtract away.",
        },
      },
      { say: "On a scope, noise has two looks you can tell apart. Hum is a clean sine at 60 Hz in the U.S. Thermal noise is fuzz with no pattern at all." },
      {
        lab: {
          title: "Chasing a weak signal on the scope",
          at: 0,
          intro: "Come to the demonstration table. Ellis has an oscilloscope, a small LED, a photodiode and a long cable. We will find a signal under the noise.",
          steps: [
            { do: "Connect the probe to nothing and look", see: "A wobbling 60 Hz sine wave, several millivolts tall. The probe picks up the building's wiring: electromagnetic interference, not thermal noise." },
            { do: "Switch to a shielded, twisted cable", see: "The hum drops to a tiny fraction. Shielding blocks electric fields, and twisting makes magnetic pickup cancel. A bare wire is an antenna." },
            { do: "Flash the dim LED, with the scope triggered by its drive", see: "On the photodiode, a very faint square wave, buried in fuzz. One sweep barely shows it. The fuzz is random, so it changes each sweep." },
            {
              do: "Average 25 sweeps together",
              ask: "Random noise falls as 1/√N when you average N sweeps. After 25 sweeps, the noise falls by about:",
              replies: ["25 times", "5 times", "2.5 times"],
              right: 1,
              why: "√25 = 5. The signal repeats the same each sweep, so it stays put, while random noise partly cancels. To gain another factor of 5, you need 25 times more sweeps.",
            },
          ],
          record: "In your own words: why does averaging help against random noise but not against a steady offset?",
          after: "That is the oldest trick in the lab: repeat and average. Signal adds up straight, noise adds up in quadrature.",
        },
      },
      {
        say: "The number that sums it up is signal-to-noise ratio: the signal's size over the noise's. Engineers often quote it in decibels, 20 log₁₀ for voltages.",
        board: {
          title: "Signal-to-noise ratio",
          lines: [
            "SNR = signal / noise   (same units, rms)",
            "In dB:  20 log₁₀(SNR) for voltages",
            "SNR = 1: signal equals noise, the detection limit",
            "Averaging N readings: SNR improves by √N",
          ],
        },
      },
      {
        solve: {
          title: "A thermocouple's smallest step",
          prompt: "A type K thermocouple gives 41 μV per kelvin. The amplifier's noise is 0.82 μV rms. A change is just visible when its signal equals the noise. What is the smallest temperature change you can detect?",
          answer: 0.02,
          tolerance: 0.001,
          unit: "K",
          hints: [
            "Smallest detectable input = noise ÷ sensitivity.",
            "0.82 μV ÷ 41 μV/K = 0.020 K.",
          ],
          solution: "Smallest detectable change = noise / sensitivity = 0.82 μV / (41 μV/K) = 0.020 K. To see 0.002 K, you need ten times less noise, or one hundred times more averaging.",
          after: "Twenty millikelvin, from a few microvolts. That is the noise floor of this sensor, in the sensor's own units.",
        },
      },
      { say: "Now put in the Johnson noise numbers. At 300 K, a 1 kΩ resistor measured over 10 kHz makes about 0.4 μV of noise, with no current flowing at all." },
      {
        check: {
          ask: "You want less Johnson noise from a sensor circuit. Which change helps?",
          replies: ["Use a larger resistor", "Widen the bandwidth", "Warm the circuit", "Narrow the bandwidth"],
          right: 3,
          why: "Noise voltage is √(4kTRΔf). Less R, less Δf or less T all reduce it, and only a narrower bandwidth is on the list. You need four times less Δf to halve the noise.",
        },
      },
      {
        solve: {
          title: "Johnson noise of a large resistor",
          prompt: "Find the Johnson noise of a 100 kΩ resistor at 300 K over a 1.0 kHz bandwidth. Use v = √(4kTRΔf), k = 1.381 × 10⁻²³ J/K. Give it in microvolts.",
          answer: 1.29,
          tolerance: 0.02,
          unit: "μV",
          hints: [
            "4kT = 4 × 1.381e-23 × 300 = 1.657 × 10⁻²⁰ J.",
            "Multiply by R Δf = 10⁵ × 10³ = 10⁸, then take the square root: √(1.657e-12) V.",
          ],
          solution: "v = √(4 × 1.381e-23 × 300 × 1e5 × 1e3) = √(1.657e-12) = 1.29e-6 V = 1.29 μV. With a 1 kΩ resistor the same bandwidth gives 0.13 μV, ten times less, since R is a hundred times smaller.",
          after: "Over a microvolt from a plain resistor, with nothing connected. That is a floor for this resistor, temperature and bandwidth.",
        },
      },
      { say: "A sensor with a large resistance is a noisy one. Put its amplifier right beside it, on a short shielded cable, before the noise piles up." },
      {
        explain: {
          ask: "In your own words: why does averaging many measurements shrink random noise but leave a real signal alone?",
          look: ["random", "signal", "average", "square root", "cancel"],
          model: "The signal repeats the same every time, so it adds up. Random noise is sometimes up and sometimes down, so it partly cancels. Averaging N readings cuts it by √N.",
        },
      },
      { pause: PAUSE },
      { say: "Averaging is slow: a hundred times more time for ten times less noise. Next time we use electronics that do far better, filters and the lock-in." },
    ],
    recap: [
      "A sensor turns what you care about into a voltage. Its sensitivity, range, resolution and linearity decide where it can be used.",
      "Noise sets the smallest signal you can see. Johnson noise is √(4kTRΔf); shot noise is √(2qIΔf); there is also 1/f noise and mains hum.",
      "Independent noises add in quadrature. Averaging N readings cuts random noise by √N, but a steady offset stays.",
      "SNR is signal over noise. The smallest detectable input is the noise divided by the sensitivity.",
    ],
    words: [
      { term: "transducer", means: "a device that turns one kind of signal into another, such as heat into voltage" },
      { term: "sensitivity", means: "output per unit of input, such as microvolts per kelvin" },
      { term: "Johnson noise", means: "thermal voltage noise in a resistor: √(4kTRΔf)" },
      { term: "shot noise", means: "noise from charge arriving in separate lumps: √(2qIΔf)" },
      { term: "signal-to-noise ratio", means: "the size of the signal divided by the size of the noise" },
      { term: "bandwidth", means: "the range of frequencies a measurement lets through, in hertz" },
    ],
    homework: {
      deed: "Measure the noise on a sensor you already own",
      how: "Pick a sensor you own: a phone's light, sound or magnetic-field sensor in a free sensor-logging app. Lay the phone still and record about 30 seconds of one reading. Export or read off 20 values. Compute their mean and their spread (standard deviation). Then average groups of 4 values and compute the spread of those averages. It should be roughly half as large. Write two sentences on what you found.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: "ep303-2",
    title: "Amplifiers, filters and lock-in detection",
    minutes: 14,
    goals: [
      "Set the gain of an op-amp stage and know its bandwidth limit",
      "Find the cutoff frequency of an RC filter",
      "Explain how a lock-in amplifier rescues a weak signal",
    ],
    steps: [
      {
        say: "A sensor's signal is often a few microvolts. You must make it bigger without making the noise bigger. Today: amplifiers, filters and the lock-in.",
        board: {
          title: "EP 303 · Lesson 2: Amplifiers, filters, lock-in",
          lines: [
            "Op-amp gain and bandwidth",
            "RC filters and the cutoff frequency",
            "The lock-in: multiply and average",
            "Choosing a reference frequency",
          ],
        },
      },
      {
        say: "The workhorse is the operational amplifier. With two resistors around it, you set its gain exactly. The op-amp itself is only the engine inside.",
        board: {
          title: "Op-amp gain",
          lines: [
            "Inverting:      gain = −R_f / R_in",
            "Non-inverting:  gain = 1 + R_f / R_in",
            "Gain × bandwidth is fixed (GBW)",
            "GBW = 1 MHz, gain 100: bandwidth only 10 kHz",
          ],
        },
      },
      { say: "Why two resistors? Feedback. The op-amp drives its output until its two inputs agree, so the precise resistors fix the gain, not the op-amp." },
      {
        check: {
          ask: "An op-amp with a gain-bandwidth product of 1 MHz is set to a gain of 50. About what bandwidth does the stage have?",
          replies: ["50 kHz", "20 kHz", "1 MHz", "200 kHz"],
          right: 1,
          why: "Bandwidth = GBW / gain = 1 MHz / 50 = 20 kHz. Bigger gain costs bandwidth. Two stages at gain 7 give nearly the same total gain, 49, with far more bandwidth.",
        },
      },
      { say: "The first stage matters most. Its noise is amplified by every stage after it, so put your quietest part right at the sensor." },
      {
        say: "Filters keep the band you want. The simplest is a resistor and a capacitor. A low-pass passes slow signals and blocks fast ones.",
        board: {
          title: "The RC low-pass filter",
          lines: [
            "Cutoff:  f_c = 1 / (2π R C)",
            "At f_c the amplitude is 0.707 (−3 dB)",
            "Above f_c it falls 20 dB per decade",
            "Swap R and C for a high-pass",
          ],
        },
      },
      {
        solve: {
          title: "Cutoff of an RC filter",
          prompt: "A low-pass filter uses R = 10 kΩ and C = 0.10 μF. Use f_c = 1/(2πRC). What is its cutoff frequency?",
          answer: 159,
          tolerance: 1,
          unit: "Hz",
          hints: [
            "RC = 10,000 × 1.0 × 10⁻⁷ = 1.0 × 10⁻³ s.",
            "f_c = 1 / (2π × 0.001) = 159 Hz.",
          ],
          solution: "RC = 10⁴ Ω × 10⁻⁷ F = 1.0 × 10⁻³ s. f_c = 1/(2π × 0.001) = 159 Hz. A 1 kHz signal is 6.3 times above f_c, so it is cut to about 0.16 of its size.",
          after: "159 Hz. Above it the filter keeps cutting, 20 dB for every factor of ten in frequency.",
        },
      },
      { say: "Chain two RC stages and the roll-off doubles to 40 dB per decade. But the stages load each other, so put a buffer between them." },
      { say: "A filter helps only as much as it narrows the bandwidth. A signal at 1 kHz with noise all around it needs a much narrower window. A lock-in has one." },
      {
        say: "The lock-in works by multiplying. If the signal is at a known frequency, multiply the input by a clean reference at that frequency, then average.",
        board: {
          title: "How a lock-in works",
          lines: [
            "V cos(ωt + φ) × cos(ωt) = ½V cos φ + ½V cos(2ωt + φ)",
            "A low-pass removes the 2ω term",
            "Output = ½ V cos φ, a steady voltage",
            "Noise at other frequencies averages away",
          ],
        },
      },
      { say: "Only noise within a narrow band of the reference gets through. That band is the low-pass filter's bandwidth, which can be a fraction of a hertz." },
      { say: "For a simple RC low-pass with time constant τ, the noise bandwidth is 1/(4τ). A one-second time constant gives 0.25 Hz." },
      {
        lab: {
          title: "Rescuing a beam from room light",
          at: 1,
          intro: "Come to the optical table. Ellis has a weak laser beam, a chopper wheel, a photodiode and a lock-in amplifier. Room lights are on. Goggles first.",
          steps: [
            { do: "Watch the photodiode on the scope, beam blocked then open", see: "A messy trace: room lamps flicker at 120 Hz, there is hiss, and the beam's signal is too small to see by eye. You cannot tell the shutter was opened." },
            {
              do: "Choose the chopper frequency",
              ask: "Mains flicker sits at 60 Hz, 120 Hz and their harmonics. Which chopper frequency suits the lock-in best?",
              replies: ["120 Hz", "1.35 kHz", "60 Hz"],
              right: 1,
              why: "Pick a reference away from mains hum and its harmonics, and high enough to avoid 1/f noise. 1.35 kHz is halfway between harmonics (22 × 60 = 1,320; 23 × 60 = 1,380). 60 and 120 Hz sit right on them.",
            },
            { do: "Chop the beam at 1.35 kHz and feed the lock-in", see: "The lock-in locks to the chopper's reference. Its readout settles to a steady 14 μV when the beam is open and drops to near zero when it is blocked." },
            {
              do: "Shift the lock-in's reference phase by 90°",
              ask: "The readout was ½V cos φ, with the phase set for a maximum. What does it read after the shift?",
              replies: ["Nearly zero", "The same", "Double"],
              right: 0,
              why: "cos 90° = 0, so the in-phase channel drops to near zero. A good lock-in has a second channel at 90° that then reads the full signal, so you lose nothing.",
            },
          ],
          record: "In your own words: how does the lock-in tell the beam's signal from the room's flicker?",
          after: "It listens only at the chopper's frequency. Everything else averages to nothing.",
        },
      },
      { say: "A lock-in is not magic. It needs a reference, so you must mark your signal: chop the light, shake the sample or drive it with an AC current." },
      {
        solve: {
          title: "Noise in a narrow bandwidth",
          prompt: "A preamp has white noise of 10 nV per √Hz. A lock-in with a very narrow filter measures only a 0.10 Hz band. Noise = density × √bandwidth. How much noise remains, in nV?",
          answer: 3.16,
          tolerance: 0.05,
          unit: "nV",
          hints: [
            "Noise = 10 nV/√Hz × √(0.10 Hz).",
            "√0.10 = 0.316, so noise = 3.16 nV.",
          ],
          solution: "Noise = 10 nV/√Hz × √0.10 Hz = 10 × 0.316 = 3.16 nV. A broadband meter over 1 kHz would see 10 × √1000 = 316 nV, a hundred times more.",
          after: "A hundred times less noise from one setting. That is why lock-ins find signals that look hopeless.",
        },
      },
      {
        check: {
          ask: "An inverting amplifier has R_in = 1 kΩ and R_f = 47 kΩ. A 2 mV input arrives. What is the output?",
          replies: ["−94 mV", "+94 mV", "−48 mV", "+2 mV"],
          right: 0,
          why: "The gain is −R_f/R_in = −47, so 2 mV becomes −94 mV. The minus sign means the output is flipped. A non-inverting stage with the same resistors would give gain 48.",
        },
      },
      {
        check: {
          ask: "A lock-in's reference is exactly 90° out of phase with your signal. The in-phase output reads about zero. What should you do?",
          replies: ["Throw out the data as noise", "Shift the phase or read the 90° channel", "Double the gain and try again", "Raise the chopper frequency"],
          right: 1,
          why: "The signal is not gone: it is in the other channel. Rotate the reference by 90°, or read the quadrature output. The magnitude √(X² + Y²) does not depend on phase at all.",
        },
      },
      {
        explain: {
          ask: "In your own words: why does a lock-in see a weak signal at a known frequency that a plain amplifier cannot?",
          look: ["reference", "multiply", "narrow", "bandwidth", "noise"],
          model: "It multiplies the input by a reference at the signal's frequency and averages. The signal becomes steady, and noise at other frequencies averages to zero. The filter sets a very narrow bandwidth.",
        },
      },
      { pause: PAUSE },
      { say: "We have now beaten noise with electronics. Next, lowering it at the source: remove the air, and cool the apparatus." },
    ],
    recap: [
      "An op-amp stage has gain −R_f/R_in (inverting) or 1 + R_f/R_in. Gain times bandwidth is fixed, so large gain costs bandwidth.",
      "An RC low-pass cuts off at f_c = 1/(2πRC), where amplitude is 0.707. Above it the signal falls 20 dB per decade.",
      "A lock-in multiplies the input by a reference and averages. Output ½V cos φ is steady, and noise away from the reference averages away.",
      "Choose a reference away from 60 Hz mains harmonics. If the output is near zero, check the phase, or read the quadrature channel.",
    ],
    words: [
      { term: "op-amp", means: "an operational amplifier; two resistors set its gain" },
      { term: "gain-bandwidth product", means: "gain times bandwidth, a fixed number for each op-amp" },
      { term: "cutoff frequency", means: "where a filter's output falls to 0.707 of its pass-band size" },
      { term: "low-pass filter", means: "a filter that passes slow signals and blocks fast ones" },
      { term: "lock-in amplifier", means: "an instrument that measures a signal at one reference frequency by multiplying and averaging" },
      { term: "chopper", means: "a spinning slotted wheel that turns a steady beam into a pulsing one" },
    ],
    homework: {
      deed: "Design an RC filter for a signal on paper",
      how: "A sensor gives a slow signal (under 5 Hz) with hum at 60 Hz. Choose a resistor and a capacitor from common values for a low-pass cutoff near 10 Hz, using f_c = 1/(2πRC). (For example, R = 16 kΩ and C = 1 μF.) Compute how much a 60 Hz hum is reduced: amplitude ≈ 1/√(1 + (f/f_c)²). Write three sentences on what your filter keeps and what it removes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: "ep303-3",
    title: "Vacuum, cold and clean measurement",
    minutes: 14,
    goals: [
      "Compute a mean free path and say which pumps reach which pressures",
      "Explain how cooling lowers noise and what cryogenic safety requires",
      "Say why surfaces and cleanliness matter in sensitive measurements",
    ],
    steps: [
      {
        say: "Some measurements cannot be done in air or at room temperature. Remove the air and nothing scatters a beam. Cool the apparatus and its noise falls.",
        board: {
          title: "EP 303 · Lesson 3: Vacuum, cold, clean",
          lines: [
            "Why vacuum: mean free path",
            "Pumps and pressure ranges",
            "Why cold: noise and heat leaks",
            "Safety and cleanliness",
          ],
        },
      },
      {
        say: "In air a molecule hits another every 70 nanometers or so. Remove most of the air and it can fly meters first. That distance is the mean free path.",
        board: {
          title: "Mean free path",
          lines: [
            "λ = kT / (√2 π d² P)",
            "Air at 300 K:  λ ≈ (6.8 × 10⁻³ Pa·m) / P",
            "1 atm (101,325 Pa): λ ≈ 67 nm",
            "1 Pa: 6.8 mm.  0.01 Pa: 0.68 m",
          ],
        },
      },
      {
        say: "Vacuum has ranges. Each needs a different pump, and gauge, and a beam of electrons or ions needs the high ones to travel without scattering.",
        board: {
          title: "Pressure ranges (in pascals)",
          lines: [
            "Rough: 10⁵ down to about 10⁻¹ Pa",
            "High vacuum: 10⁻¹ down to about 10⁻⁷ Pa",
            "Ultra-high vacuum: below about 10⁻⁷ Pa",
            "Rough: scroll or rotary pump. High: a turbo pump",
            "Boundaries vary by source; some add a 'medium' range.",
          ],
        },
      },
      { say: "Gauges differ too. A Pirani gauge reads heat loss to the gas, down to about 0.1 Pa. Below that, an ion gauge counts ions made from the gas." },
      { say: "A turbomolecular pump's blade tips move at hundreds of meters per second, near the molecules' speed. It cannot start from air: a rough pump backs it." },
      { say: "Why pump at all? An electron beam or an atom beam must get from source to target without a collision, so λ has to be much longer than the chamber." },
      {
        lab: {
          title: "A bell jar and a pump",
          at: 0,
          intro: "Come to the demonstration table. Ellis has a glass bell jar over a marshmallow, a cup of room-temperature water, a small bell and a pressure gauge.",
          steps: [
            { do: "Start the rough pump and watch the gauge", see: "The pressure falls from 101 kPa. The marshmallow swells visibly: the air trapped in it is pushing out against less and less outside." },
            { do: "Keep pumping and watch the water", see: "At around 2.3 kPa the 20 °C water begins to boil, with no heat added. The water cools itself as it boils off. Cold bubbling water is a strange sight." },
            {
              do: "Explain why it boils",
              ask: "Why does room-temperature water boil under low pressure?",
              replies: ["Boiling begins when vapor pressure equals the surrounding pressure", "The pump warms the water", "Vacuum makes water heavier"],
              right: 0,
              why: "Water at 20 °C has a vapor pressure of about 2.3 kPa. Once the jar pressure falls to that, bubbles form freely. You did not heat it: you lowered the pressure around it.",
            },
            { do: "Ring the bell on its soft mount", see: "As the air thins the ring grows much fainter, though you still see the clapper strike. Sound needs gas to carry it." },
            {
              do: "Estimate the mean free path at 100 Pa",
              ask: "The gauge reads 100 Pa. Using λ ≈ 6.8 × 10⁻³ Pa·m / P, the mean free path is about:",
              replies: ["68 μm", "6.8 mm", "68 nm"],
              right: 0,
              why: "λ = 6.8e-3 / 100 = 6.8e-5 m = 68 μm. Crossing a 20 cm jar, a molecule still hits others about 3,000 times. With water in the jar, its vapor keeps the pressure from falling far.",
            },
          ],
          record: "In your own words: what changed for the marshmallow and the water when the pressure fell?",
          after: "Low pressure changes what matter does. In a good vacuum a molecule can cross a whole chamber without a collision.",
        },
      },
      {
        solve: {
          title: "Mean free path in a good vacuum",
          prompt: "A chamber is pumped to 1.0 × 10⁻⁴ Pa. For air at room temperature, λ ≈ (6.8 × 10⁻³ Pa·m) / P. What is the mean free path, in meters?",
          answer: 68,
          tolerance: 1,
          unit: "m",
          hints: [
            "λ = 6.8 × 10⁻³ / P, with P in pascals.",
            "6.8e-3 / 1.0e-4 = 68 m.",
          ],
          solution: "λ = 6.8e-3 Pa·m / 1.0e-4 Pa = 68 m. The chamber is only a meter or two across, so a molecule hits a wall dozens of times before it hits another molecule. Gas now acts as separate particles.",
          after: "Sixty-eight meters, in a chamber a meter or two across. Beams of electrons and atoms fly straight across it, as in an electron microscope.",
        },
      },
      { say: "Pressure sets how fast a clean surface gets dirty. At 10⁻⁴ Pa (10⁻⁶ torr) it gathers a layer of gas in about a second. At 10⁻⁷ Pa, about 20 minutes." },
      {
        check: {
          ask: "You shut a valve on a pumped chamber and the pressure creeps up. It rises fast at first, then slows down. What is the likely cause?",
          replies: ["A real leak, which would rise at a steady rate", "Gas coming off the walls (outgassing), which fades", "The pump is too hot", "The gauge is lying"],
          right: 1,
          why: "A real leak lets in gas at a steady rate, so the pressure climbs steadily. Outgassing from walls, water and fingerprints starts fast and fades. Baking the chamber drives it out.",
        },
      },
      {
        say: "Now cold. Liquid nitrogen boils at 77 K. Liquid helium at 4.2 K. Johnson noise goes as √T, so cooling a resistor from 300 K to 4.2 K cuts it a lot.",
        board: {
          title: "Why cool a detector",
          lines: [
            "Johnson noise voltage ∝ √T  (same R and Δf)",
            "300 K → 77 K: noise ÷ 1.97",
            "300 K → 4.2 K: noise ÷ 8.45",
            "Cooled detectors also lose thermal 'dark' signal",
          ],
        },
      },
      { say: "Heat leaks into cold things three ways: through solids, through gas, and as radiation. A dewar's vacuum jacket stops gas. Shiny layers cut radiation." },
      { say: "A cold shield helps with radiation. A 77 K shield around a 4 K stage intercepts most of the heat from 300 K walls, since radiated power goes as T⁴." },
      {
        solve: {
          title: "Cooling to helium",
          prompt: "A resistor's Johnson noise goes as √T. By what factor does its noise voltage fall when it is cooled from 300 K to liquid helium's 4.2 K, with the same R and bandwidth?",
          answer: 8.45,
          tolerance: 0.05,
          hints: [
            "Noise ∝ √T, so the ratio is √(300 / 4.2).",
            "300 / 4.2 = 71.4, and √71.4 = 8.45.",
          ],
          solution: "The ratio of noise voltages is √(300/4.2) = √71.4 = 8.45. So noise falls to about 12% of its room-temperature level. To gain the same by averaging you would need 71 times more time.",
          after: "Eightfold less thermal noise, for a bath of liquid helium. In practice the resistor's own value R also changes when it is cooled.",
        },
      },
      {
        check: {
          ask: "Liquid nitrogen boils into gas that takes up about 700 times the liquid's volume. What is the main danger in a small closed room?",
          replies: ["The gas can explode", "The gas is poisonous", "It pushes out the oxygen", "The gas is too hot"],
          right: 2,
          why: "Nitrogen is not toxic, but it pushes oxygen out, and you can black out with no warning. In a small closed room a spill can leave too little to breathe. Ventilate, wear a face shield, never seal it in.",
        },
      },
      { say: "Finally, clean. A fingerprint outgasses for weeks. Wear gloves, use clean metal, and bake the chamber for hours at 100 to 200 °C. Dust ruins optics." },
      {
        explain: {
          ask: "In your own words: why do experimenters pump out the air and cool the apparatus? Give one reason for each.",
          look: ["mean free path", "noise", "collisions", "thermal", "clean"],
          model: "A vacuum lengthens the mean free path, so beams travel without scattering and the surface stays clean. Cooling lowers thermal noise, which goes as the square root of temperature.",
        },
      },
      { pause: PAUSE },
      { say: "One lesson left. You have the sensors, the electronics and the clean cold chamber. Now: how to record, analyze and report what you measured." },
    ],
    recap: [
      "Mean free path in air at 300 K is about (6.8 × 10⁻³ Pa·m)/P: 67 nm at one atmosphere, 68 m at 10⁻⁴ Pa.",
      "A rough pump reaches about 1 to 0.1 Pa and backs a turbo pump for high vacuum. Ultra-high vacuum needs baking to drive off gas.",
      "Johnson noise ∝ √T, so cooling to 4.2 K cuts it 8.45 times. Heat leaks in by solids, gas and radiation: a vacuum jacket stops gas.",
      "Liquid nitrogen expands about 700 times, so ventilate and never seal it in. Fingerprints and dust ruin clean measurements.",
    ],
    words: [
      { term: "mean free path", means: "the average distance a molecule travels between collisions" },
      { term: "turbomolecular pump", means: "a fast bladed pump for high vacuum; needs a rough pump behind it" },
      { term: "outgassing", means: "gas slowly released from walls and surfaces inside a vacuum chamber" },
      { term: "bakeout", means: "heating a chamber for hours to drive off water and gas" },
      { term: "cryogenic", means: "at very low temperature, such as liquid nitrogen at 77 K" },
      { term: "dewar", means: "a vacuum-jacketed flask for holding cold liquids" },
    ],
    homework: {
      deed: "Boil water at room temperature with a syringe",
      how: "You need a large plastic syringe (60 mL, no needle) and a little warm tap water, no hotter than 40 °C. Draw in about 10 mL of water, hold the tip up and push out every bit of air, then seal the tip firmly with a cap or a finger. Pull the plunger back hard. Small bubbles should form as the pressure falls to the water's vapor pressure. Write two sentences explaining why it boils without being heated.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: "ep303-4",
    title: "Data acquisition, error analysis and a final experiment",
    minutes: 14,
    goals: [
      "Choose a sampling rate and an ADC resolution",
      "Compute a mean, a standard error and a propagated uncertainty",
      "Report a result with its uncertainty and judge it against a known value",
    ],
    steps: [
      {
        say: "The last link is the record. The sensor makes a voltage, the electronics clean it, a computer stores it. Then comes the honest part: how sure are you?",
        board: {
          title: "EP 303 · Lesson 4: Data and uncertainty",
          lines: [
            "ADC resolution and sampling rate",
            "Random and systematic errors",
            "Mean, standard error, propagation",
            "A final experiment, reported honestly",
          ],
        },
      },
      {
        say: "An analog-to-digital converter turns volts into numbers. An N-bit one has 2^N levels across its range. One step is the LSB, its smallest change.",
        board: {
          title: "The ADC",
          lines: [
            "LSB = V_range / 2^N",
            "12 bits over 10 V: 10/4096 = 2.44 mV",
            "16 bits over 10 V: 0.153 mV",
            "Quantization noise ≈ LSB / √12",
          ],
        },
      },
      {
        solve: {
          title: "One step of a converter",
          prompt: "A data-acquisition card has a 12-bit ADC spanning 0 to 10 V. Using LSB = V_range / 2^N, what is the size of one step, in millivolts?",
          answer: 2.44,
          tolerance: 0.01,
          unit: "mV",
          hints: [
            "2¹² = 4096 levels across 10 V.",
            "10 V / 4096 = 0.00244 V = 2.44 mV.",
          ],
          solution: "LSB = 10 V / 2¹² = 10 / 4096 = 0.00244 V = 2.44 mV. Anything smaller than this is lost, unless noise dithers the signal and averaging recovers it.",
          after: "Each added bit halves the step. Sixteen bits give 0.153 mV.",
        },
      },
      { say: "Sampling rate matters as much. To record frequency f, sample faster than 2f: the Nyquist rule. Slower, and it folds down to a false lower frequency." },
      {
        check: {
          ask: "A 900 Hz tone is sampled at 1,000 samples per second. What frequency appears in the data?",
          replies: ["900 Hz", "1,900 Hz", "100 Hz", "500 Hz"],
          right: 2,
          why: "Nyquist's limit here is 500 Hz, and 900 is above it. The tone folds to |1000 − 900| = 100 Hz. Put a low-pass anti-alias filter before the ADC so it never happens.",
        },
      },
      { say: "Sampling fast has a bonus. If the ADC is noisy, take many samples and average them: that beats down both the noise and the quantization steps." },
      {
        say: "Now uncertainty. A result without one is just a number. There are two kinds of error, and they behave differently when you repeat the measurement.",
        board: {
          title: "Two kinds of error",
          lines: [
            "Random: scatters both ways; averaging reduces it",
            "Systematic: shifts every reading the same way",
            "   (a wrong calibration, a ruler that has shrunk)",
            "Averaging cannot reduce a systematic error",
          ],
        },
      },
      {
        say: "For repeated readings, report the mean. The spread of single readings is the standard deviation s. The mean's uncertainty is smaller: s over √N.",
        board: {
          title: "Mean and standard error",
          lines: [
            "mean = Σx / N",
            "s = √( Σ(x − mean)² / (N − 1) )",
            "standard error = s / √N",
            "Report:  mean ± standard error, with units",
          ],
        },
      },
      { say: "Now put it all together on one real measurement. Priya has a diffraction grating on the laser bench. We will get a wavelength, with an error bar." },
      {
        lab: {
          title: "Measure a laser's wavelength",
          at: 2,
          intro: "Come to the laser bench. Priya has a red diode laser, a 300 lines per millimeter grating and a screen exactly 1.000 m away. Goggles on.",
          steps: [
            { do: "Align the beam through the grating", see: "On the screen is a bright central spot, with a first-order spot to each side. The grating spacing is d = 1/300 mm = 3.333 μm." },
            { do: "Measure the center to first-order distance 5 times", see: "Your five readings in centimeters: 20.0, 19.8, 19.9, 19.7, 19.9. They scatter by a couple of millimeters, from your eye and the spot's width." },
            {
              do: "Average the readings",
              ask: "What is the mean distance y?",
              replies: ["19.86 cm", "19.90 cm", "20.00 cm"],
              right: 0,
              why: "Sum = 99.3 cm, and 99.3 ÷ 5 = 19.86 cm. The first reply is the mean. The others are single readings.",
            },
            {
              do: "Find the uncertainty of the mean",
              ask: "The standard deviation of your five readings is s = 0.114 cm. What is the standard error of the mean?",
              replies: ["0.114 cm", "0.051 cm", "0.57 cm"],
              right: 1,
              why: "Standard error = s/√N = 0.114/√5 = 0.051 cm. The mean is better known than any one reading. Do not report s as the uncertainty of an average.",
            },
            {
              do: "Compute the wavelength from d sin θ = λ",
              ask: "With tan θ = y/L = 0.1986 and d = 3,333 nm, sin θ = 0.1948. The wavelength is:",
              replies: ["649 nm", "662 nm", "195 nm"],
              right: 0,
              why: "λ = d sin θ = 3,333 × 0.1948 = 649 nm. The 662 nm reply used tan θ in place of sin θ. At 11° that small-angle slip costs 2%, which is bigger than the standard error.",
            },
          ],
          record: "In your own words: what is your result with its uncertainty, and what could still be a systematic error?",
          after: "649 nm, give or take 2: the 0.26% uncertainty in y carries through to λ. The label says 650, so your result and the label agree.",
        },
      },
      {
        say: "A result computed from several measurements inherits their uncertainties. For products and quotients, add relative uncertainties in quadrature.",
        board: {
          title: "Propagating uncertainty",
          lines: [
            "Sums or differences: add absolute uncertainties in quadrature",
            "Products or quotients: add relative ones in quadrature",
            "A power xⁿ: relative uncertainty is n × that of x",
            "Pendulum: g = 4π² L / T²  (T counts twice)",
          ],
        },
      },
      { say: "The weak link is the input with the largest relative uncertainty after any power is applied. Improve that one first. The others matter little." },
      {
        solve: {
          title: "Uncertainty in g from a pendulum",
          prompt: "A pendulum has L = 1.000 ± 0.002 m and period T = 2.007 ± 0.004 s, giving g = 4π²L/T² = 9.80 m/s². The relative uncertainty of g is √[(δL/L)² + (2δT/T)²]. What is the uncertainty in g?",
          answer: 0.044,
          tolerance: 0.004,
          unit: "m/s²",
          hints: [
            "δL/L = 0.002. 2δT/T = 2 × 0.004 / 2.007 = 0.00399.",
            "√(0.002² + 0.00399²) = 0.00446. Multiply by 9.80.",
          ],
          solution: "Relative uncertainty = √(0.002² + 0.00399²) = √(1.99e-5) = 0.00446, which is 0.45%. Times 9.80 gives δg = 0.044 m/s². So g = 9.80 ± 0.04 m/s². The period dominates, because it counts twice.",
          after: "9.80 ± 0.04 m/s². To improve it, time more swings. The period was the weak link.",
        },
      },
      {
        check: {
          ask: "You measure g = 9.74 ± 0.03 m/s² and the accepted value is 9.81. Is your result consistent with it?",
          replies: ["Yes, they differ by only 0.07", "Probably not: the gap is 2.3 uncertainties", "Yes, since the quoted uncertainty is small", "No, the result must equal 9.81 exactly"],
          right: 1,
          why: "The gap is 0.07, or 0.07/0.03 = 2.3 uncertainties: a warning of a systematic error, such as a length measured to the wrong point. Agree within uncertainty, not exactly.",
        },
      },
      { say: "Last, how to report. Give value, uncertainty and units, the uncertainty to one or two digits and the value rounded to match: 9.80 ± 0.04 m/s²." },
      { say: "Then say what limited you and what you would do next. An honest line on the weak link beats a decimal place you cannot defend." },
      {
        note: {
          prompt: "Write your final report line for the wavelength measurement: value, uncertainty, units, and one sentence on the biggest limit.",
          example: "λ = 649 ± 2 nm. Reading the spot position by eye limited it.",
        },
      },
      { pause: PAUSE },
      { say: "That is experimental physics: measure, clean, record and report with honest error bars. Go build something that measures something small." },
    ],
    recap: [
      "An N-bit ADC over range V has steps of V/2^N: 2.44 mV for 12 bits over 10 V. Sample faster than twice the highest frequency, or it aliases.",
      "Random errors average down, systematic errors do not. Report mean ± standard error, where the standard error is s/√N.",
      "Uncertainties combine in quadrature: relative ones for products and quotients, with a power multiplying the relative uncertainty.",
      "Report value, uncertainty and units together, compare with known values in terms of uncertainties, and name the weak link.",
    ],
    words: [
      { term: "LSB", means: "the least significant bit: the smallest step an ADC can show" },
      { term: "Nyquist rate", means: "twice the highest frequency in a signal, the minimum sampling rate" },
      { term: "aliasing", means: "a fast signal appearing as a false slow one because of too-slow sampling" },
      { term: "systematic error", means: "a consistent shift in all readings that averaging cannot fix" },
      { term: "standard error", means: "s/√N, the uncertainty of a mean of N readings" },
      { term: "propagation of uncertainty", means: "working out the uncertainty of a result from those of its inputs" },
    ],
    homework: {
      deed: "Measure g with a pendulum and report it with uncertainty",
      how: "Hang a small weight on a string of about 1 m. Measure the length from the pivot to the middle of the weight, with a ruler (estimate its uncertainty). Time 10 swings with a phone stopwatch, five times, and divide each by 10 for the period. Compute the mean period and its standard error, then g = 4π²L/T², and the uncertainty in g by the quadrature rule. Compare with 9.8 m/s² and write a sentence on the weak link.",
    },
  },

  // ═════════════════════════════════════════════ Unit 2 · Practice (lessons 5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: "ep303-5",
    title: "A noise budget for a photodiode amplifier",
    minutes: 14,
    goals: [
      "Write a noise budget that lists every source in the same units",
      "Find which noise dominates a photodiode amplifier",
      "Tell when a detector is shot-noise limited",
    ],
    steps: [
      {
        say: "Welcome to Practice. In unit 1 you met each noise alone. Now you add them up for a real circuit, the way a lab does before it buys a part.",
        board: {
          title: "EP 303 · Lesson 5: A noise budget",
          lines: [
            "List every noise source",
            "Put them all in the same units",
            "Add in quadrature; find the biggest",
            "Fix the biggest one first",
          ],
        },
      },
      { say: "Our circuit is the most common one in optics: a photodiode feeding a transimpedance amplifier. It turns a tiny current into a voltage." },
      {
        say: "The feedback resistor sets the gain: one microamp through 1 MΩ gives one volt out. The resistor also adds its own Johnson noise.",
        board: {
          title: "Transimpedance amplifier",
          lines: [
            "V_out = I_photo × R_f",
            "Resistor noise as a current: √(4kTΔf / R_f)",
            "Shot noise of the light: √(2 q I Δf)",
            "Total current noise: add them in quadrature",
          ],
        },
      },
      { say: "Here is the trick for a fair budget. Turn every noise into a current at the input, so you compare like with like. Volts and amps never mix." },
      { say: "Worked example. R_f = 1 MΩ, Δf = 1 kHz, 300 K. The resistor's voltage noise is 4.07 μV. Divide by 1 MΩ: 4.07 pA of current noise." },
      {
        say: "A mistake people make: they think a bigger feedback resistor is noisier. Its voltage noise grows as √R, but its current noise falls as 1/√R.",
        board: {
          title: "Bigger R_f is quieter",
          lines: [
            "Signal out grows as R_f",
            "Resistor's noise out grows only as √R_f",
            "So SNR from the resistor improves as √R_f",
            "Limit: R_f with the diode's capacitance cuts bandwidth",
          ],
        },
      },
      {
        solve: {
          title: "Total current noise",
          prompt: "A photodiode gives 10 nA. Its 1 MΩ feedback resistor adds 4.07 pA rms of current noise over 1 kHz. Shot noise is √(2qIΔf), with q = 1.602 × 10⁻¹⁹ C. What is the total current noise, in pA?",
          answer: 4.45,
          tolerance: 0.05,
          unit: "pA",
          hints: [
            "Shot noise = √(2 × 1.602e-19 × 1e-8 × 1e3) = √(3.20e-24) = 1.79 pA.",
            "Total = √(4.07² + 1.79²) pA.",
          ],
          solution: "Shot noise = √(2 × 1.602e-19 × 10e-9 × 1000) = 1.79 pA. Total = √(4.07² + 1.79²) = √(16.56 + 3.20) = √19.77 = 4.45 pA. The resistor dominates here.",
          after: "The resistor wins at this light level. A 10 MΩ resistor would cut its share to 1.29 pA and leave the light's own shot noise on top.",
        },
      },
      {
        check: {
          ask: "In that budget, the resistor gives 4.07 pA and shot noise 1.79 pA. Which change gives the biggest drop in total noise?",
          replies: ["A quieter op-amp", "A larger feedback resistor", "A shorter cable to the scope", "More light on the diode"],
          right: 1,
          why: "Fix the biggest term first. The resistor's current noise falls as 1/√R_f. More light raises shot noise too, and the op-amp and cable were not the largest terms.",
        },
      },
      { say: "When is a detector shot-noise limited? When the light's own shot noise beats the resistor's. That happens above I = 2kT / (q R_f)." },
      { say: "At room temperature 2kT/q is about 52 millivolts. So with 1 MΩ, above about 52 nA, the light itself is the noisiest thing. That is the ideal." },
      {
        lab: {
          title: "Measuring a photodiode's noise floor",
          at: 1,
          intro: "Come to the optical table. Ellis has a photodiode on a 1 MΩ amplifier, an AC-coupled gain-of-1000 stage, and an rms meter at 1 kHz bandwidth.",
          steps: [
            { do: "Cap the photodiode and read the rms meter", see: "4.1 mV rms. Divide by the gain of 1000 and by 1 MΩ: 4.1 pA at the input. That is the resistor's Johnson noise, just as the budget said." },
            { do: "Let in light for 10 nA of photocurrent", see: "4.5 mV rms. The shot noise of the light has joined in, in quadrature: a small rise, as the budget predicted." },
            {
              do: "Raise the light to 1 μA",
              ask: "Shot noise at 1 μA over 1 kHz is 17.9 pA. Which noise now dominates the reading?",
              replies: ["The feedback resistor", "Shot noise of the light", "The rms meter"],
              right: 1,
              why: "17.9 pA beats 4.07 pA by four times. The total is √(4.07² + 17.9²) = 18.4 pA, and the meter reads about 18.4 mV. You are now shot-noise limited.",
            },
            { do: "Wave a hand near the input cable", see: "Spikes jump on the meter. Pickup is not in any formula. Shield it, keep the cable short and keep the amplifier near the diode." },
          ],
          record: "Write your measured noise at the three light levels beside the budget's numbers. Which ones agree?",
          after: "Budget, then measure. When they agree, you understand your circuit. When they do not, something is picking up noise you did not list.",
        },
      },
      {
        check: {
          ask: "Your measured noise is three times the budget's total. What is the most likely reason?",
          replies: ["Shot noise is wrong for light", "A source you did not list, such as pickup", "Quadrature should be a straight sum", "The resistor is too large"],
          right: 1,
          why: "The physics of Johnson and shot noise is solid. A big excess almost always means a source left off the list: hum, a ground loop, a noisy power supply or a lamp.",
        },
      },
      {
        say: "Here is the whole budget for our circuit at 10 nA. Square each term and you see the resistor owns more than four fifths of the noise.",
        board: {
          title: "Budget at 10 nA, 1 kHz",
          lines: [
            "Feedback resistor (1 MΩ):  4.07 pA   (84%)",
            "Shot noise of 10 nA:        1.79 pA   (16%)",
            "Total, in quadrature:       4.45 pA",
            "Biggest term: the resistor",
          ],
        },
      },
      { say: "One more source for a real list: the op-amp's own voltage noise. Across the diode's capacitance it grows with frequency, so check its datasheet." },
      { say: "Keep the budget as a table: source, formula, value, share of the total. Square each value and you see its share at a glance." },
      {
        explain: {
          ask: "In your own words: why should you put every noise in the same units before adding them?",
          look: ["units", "current", "quadrature", "compare", "input"],
          model: "You can only add like with like. Turning each noise into a current at the input lets you add them in quadrature and see which one is biggest, so you fix that one first.",
        },
      },
      { pause: PAUSE },
      { say: "A good budget turns a guess into a plan. Next time: the lock-in, set up for real, with its time constant and its traps." },
    ],
    recap: [
      "A noise budget lists every source, in the same units at the input, and adds them in quadrature.",
      "In a transimpedance amplifier, a bigger feedback resistor lowers its own current noise as 1/√R_f.",
      "A detector is shot-noise limited above I = 2kT/(qR_f), about 52 nA for 1 MΩ at room temperature.",
      "If the measured noise beats the budget, look for what is not on the list: pickup, hum or a ground loop.",
    ],
    words: [
      { term: "noise budget", means: "a table of every noise source in a measurement and its share of the total" },
      { term: "transimpedance amplifier", means: "an amplifier that turns an input current into an output voltage" },
      { term: "feedback resistor", means: "the resistor that sets a transimpedance amplifier's gain, in volts per amp" },
      { term: "shot-noise limited", means: "a detector whose biggest noise is the randomness of the signal itself" },
      { term: "rms meter", means: "an instrument that reads the root-mean-square size of a fluctuating signal" },
    ],
    homework: {
      deed: "Write a noise budget table for a sensor you own",
      how: "Take the phone sensor you logged in lesson 1, or any sensor with a datasheet you can find online (a cheap photodiode or thermistor). In a spreadsheet, list at least three noise sources: its own random noise, the steps of its reading (resolution ÷ √12), and anything around it (room light, vibration). Give each a value in the sensor's units, add them in quadrature, and mark the biggest. Save the file.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: "ep303-6",
    title: "Setting up a lock-in for real",
    minutes: 14,
    goals: [
      "Choose a reference frequency that avoids hum and 1/f noise",
      "Pick a time constant and know how long to wait",
      "Find the noise a lock-in lets through from its bandwidth",
    ],
    steps: [
      {
        say: "You know what a lock-in does. Today you set one up, step by step, and meet the mistakes that waste a week in a real lab.",
        board: {
          title: "EP 303 · Lesson 6: A lock-in, set up",
          lines: [
            "1. Choose the reference frequency",
            "2. Set the sensitivity; watch for overload",
            "3. Choose the time constant and slope",
            "4. Set the phase, or read R",
          ],
        },
      },
      { say: "Step one, the frequency. Stay well clear of 60 Hz and its harmonics, 120 and 180. Go high enough to escape 1/f noise, often a few hundred hertz." },
      { say: "A favorite is an odd number like 317 Hz or 1.37 kHz. Round numbers near mains harmonics invite trouble, and so does the chopper on the next bench." },
      {
        check: {
          ask: "Which chopper frequency is the best choice for a weak optical signal in a U.S. lab?",
          replies: ["60 Hz", "120 Hz", "5 Hz", "317 Hz"],
          right: 3,
          why: "60 and 120 Hz sit on mains hum and its harmonic. 5 Hz lies deep in 1/f noise and drift. 317 Hz avoids both and is easy for a mechanical chopper.",
        },
      },
      { say: "Step two, sensitivity. A huge interfering signal can overload the input even when your signal is tiny. Watch the overload light, not just the reading." },
      {
        say: "Step three, the time constant τ. It sets how narrow the lock-in listens. Longer τ means less noise, but a slower answer.",
        board: {
          title: "Time constant and bandwidth",
          lines: [
            "First-order filter (6 dB/oct):  ENBW = 1 / (4τ)",
            "Noise let through = noise density × √ENBW",
            "Wait about 5τ after any change to settle",
            "Steeper slopes (24 dB/oct) settle in more τ",
          ],
        },
      },
      { say: "ENBW is the equivalent noise bandwidth: the width of an ideal box filter that lets through the same noise. It is the Δf in your noise formulas." },
      {
        solve: {
          title: "Noise through a lock-in",
          prompt: "The noise at a lock-in's input is 20 nV/√Hz. You set a first-order time constant of τ = 0.3 s, so ENBW = 1/(4τ). How much rms noise is left at the output, in nV?",
          answer: 18.3,
          tolerance: 0.2,
          unit: "nV",
          hints: [
            "ENBW = 1 / (4 × 0.3) = 0.833 Hz.",
            "Noise = 20 nV/√Hz × √0.833 Hz.",
          ],
          solution: "ENBW = 1/(4 × 0.3 s) = 0.833 Hz. Noise = 20 × √0.833 = 20 × 0.913 = 18.3 nV. Over a 10 kHz scope bandwidth the same input gives 2,000 nV: about a hundred times more.",
          after: "Eighteen nanovolts from a noisy room. That is why one lock-in can see a signal a scope would never show.",
        },
      },
      {
        say: "Step four, the phase. The lock-in reports X, in phase, and Y, ninety degrees out. If you do not know the phase, read R = √(X² + Y²).",
        board: {
          title: "X, Y and R",
          lines: [
            "X: the part in phase with the reference",
            "Y: the part 90° behind it",
            "R = √(X² + Y²): size, whatever the phase",
            "θ = the phase angle; auto-phase sets Y = 0",
          ],
        },
      },
      { say: "Auto-phase only works with a clear signal. On a signal buried in noise it chases the noise. Set the phase on a strong signal first, then weaken it." },
      { say: "A trap with R: it is never negative, so pure noise gives a small positive R. With no signal, X averages to zero but R does not. Use X when you can." },
      {
        lab: {
          title: "A chopped laser on the lock-in",
          at: 2,
          intro: "Come to the laser bench, goggles on. Priya has a diode laser through a chopper onto a far card, and a photodiode reading the scattered light.",
          steps: [
            { do: "Set the chopper to 60 Hz and read X", see: "X jumps and wanders with no pattern. The lamp overhead flickers at 120 Hz and the wiring hums at 60. Your signal shares a frequency with the hum." },
            { do: "Move the chopper to 317 Hz", see: "X settles to 2.40 μV, steady to the third digit. Same light, same diode, new frequency: away from the hum, the lock-in hears only you." },
            {
              do: "Change the time constant from 100 ms to 1 s",
              ask: "With a time constant ten times longer, by how much does the noise on X fall?",
              replies: ["Ten times", "About three times", "It does not change"],
              right: 1,
              why: "ENBW falls ten times, and noise falls as its square root: √10 ≈ 3.2. The price is time. You now wait about 5 s, not 0.5 s, for each reading to settle.",
            },
            { do: "Press auto-phase", see: "Y drops to near zero and X rises to equal R. The lock-in turned its reference to match the signal's phase. Now X alone holds the signal." },
          ],
          record: "Write down X, Y and R at 60 Hz and at 317 Hz, with the time constant you used.",
          after: "A frequency moved and a dial turned, and the noise fell a hundredfold. Setup is half the measurement.",
        },
      },
      {
        check: {
          ask: "You change the laser's power and read the lock-in at once, with τ = 1 s. What goes wrong?",
          replies: ["Nothing: the lock-in reads instantly", "The reading has not settled yet", "The phase flips by 180°", "The chopper stops"],
          right: 1,
          why: "A filter takes time to respond. After a change wait about 5τ, here 5 s, for a first-order filter. Reading early is one of the most common lab mistakes.",
        },
      },
      {
        say: "Four traps catch most beginners. Every one of them has cost a real student a week, so write them down.",
        board: {
          title: "Lock-in traps",
          lines: [
            "Reference near a mains harmonic",
            "Input overloaded by a big interfering signal",
            "Read before 5τ has passed",
            "R read from noise alone and called a signal",
          ],
        },
      },
      { say: "One more habit: before the real run, block the beam and read the lock-in. That reading is your zero. Subtract it, and note it in your notebook." },
      {
        note: {
          prompt: "Write your own four-step checklist for setting up a lock-in, one line a step.",
          example: "1. Frequency away from 60 Hz harmonics. 2. Sensitivity, no overload. 3. τ, wait 5τ. 4. Auto-phase, read X.",
        },
      },
      { pause: PAUSE },
      { say: "That checklist is worth taping to the instrument. Next: vacuum and cold done for real, with pump times and heat loads." },
    ],
    recap: [
      "Choose a reference frequency away from 60 Hz and its harmonics and above the 1/f region, often a few hundred hertz.",
      "A first-order time constant τ gives ENBW = 1/(4τ); output noise is the input noise density times √ENBW.",
      "Wait about 5τ after any change before you read. Watch the overload light as well as the reading.",
      "Read X after auto-phase when you can; R is never negative and shows a small positive value from noise alone.",
    ],
    words: [
      { term: "reference frequency", means: "the frequency at which the signal is switched, which the lock-in listens to" },
      { term: "time constant", means: "the averaging time of the lock-in's output filter, τ" },
      { term: "ENBW", means: "equivalent noise bandwidth: the width of an ideal filter passing the same noise" },
      { term: "noise density", means: "noise per root hertz of bandwidth, such as nV/√Hz" },
      { term: "auto-phase", means: "a lock-in setting that turns the reference so the whole signal is in X" },
      { term: "overload", means: "an input too large for the instrument's range, which corrupts the reading" },
    ],
    homework: {
      deed: "Find the hum and its harmonics in your own room",
      how: "Install a free spectrum analyzer app on your phone (any audio FFT app). In a quiet room, hold the phone near a running fridge, a fan or a laptop charger and record the spectrum. Look for peaks at 60, 120 and 180 Hz (50, 100, 150 Hz outside the Americas). Screenshot it, label the peaks, and pick a frequency you would use for a lock-in in that room. Write one sentence on why.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: "ep303-7",
    title: "Pump-down times, leaks and heat loads",
    minutes: 14,
    goals: [
      "Estimate how long a pump takes to reach a pressure",
      "Tell a leak from outgassing and find a leak",
      "Compute the radiant heat load on a cold part",
    ],
    steps: [
      {
        say: "Unit 1 told you why vacuum and cold help. Today you do the sums a vacuum technician does before switching on: how long, how cold, how much heat.",
        board: {
          title: "EP 303 · Lesson 7: Vacuum and cold, by numbers",
          lines: [
            "Pump-down time:  t = (V / S) ln(p₀ / p)",
            "Effective speed:  1/S_eff = 1/S + 1/C",
            "Leak or outgassing: the rate-of-rise test",
            "Radiant heat:  P = ε σ A (T_hot⁴ − T_cold⁴)",
          ],
        },
      },
      { say: "In rough vacuum a pump removes a fixed volume each second, its speed S in liters per second. So pressure falls exponentially, with time constant V/S." },
      {
        solve: {
          title: "Roughing down a chamber",
          prompt: "A 50 L chamber starts at 1.0 × 10⁵ Pa. A roughing pump has an effective speed of 5.0 L/s. Using t = (V/S) ln(p₀/p), how long until it reaches 10 Pa, in seconds?",
          answer: 92,
          tolerance: 1,
          unit: "s",
          hints: [
            "V/S = 50 / 5 = 10 s.",
            "ln(1e5 / 10) = ln(1e4) = 9.21. Multiply by 10 s.",
          ],
          solution: "t = (V/S) ln(p₀/p) = (50/5) × ln(10⁴) = 10 × 9.21 = 92 s. In practice it takes longer, because gas leaving the walls keeps feeding the chamber as the pressure falls.",
          after: "About a minute and a half on paper. Every real chamber is slower, and the walls are why.",
        },
      },
      {
        say: "A pump is only as fast as the pipe that feeds it. The pipe has a conductance C, and the two combine like resistors in series.",
        board: {
          title: "Pump and pipe in series",
          lines: [
            "1/S_eff = 1/S + 1/C",
            "Long, narrow pipe: small C, slow pumping",
            "Short and wide wins every time",
            "A 250 L/s turbo on a 100 L/s pipe gives 71 L/s",
          ],
        },
      },
      {
        check: {
          ask: "A 250 L/s turbo pump is joined by a pipe of conductance 100 L/s. What is the effective pumping speed?",
          replies: ["350 L/s", "250 L/s", "71 L/s", "100 L/s"],
          right: 2,
          why: "1/S_eff = 1/250 + 1/100 = 0.004 + 0.010 = 0.014, so S_eff = 71 L/s. The pipe throws away more than two thirds of the pump. It can never be faster than either one alone.",
        },
      },
      { say: "Now the most common question in any vacuum lab: is it a leak or is it outgassing? Close the valve to the pump and watch the pressure rise." },
      { say: "The two need different cures. A leak needs a wrench and a new seal. Outgassing needs time, a bake, or cleaner parts. So know which one you have first." },
      { say: "A leak lets in gas at a steady rate, so the pressure climbs in a straight line. Outgassing starts fast and slows, curving over as the walls empty." },
      {
        lab: {
          title: "Finding a leak with helium",
          at: 0,
          intro: "Come to the demonstration table. Ellis has a small steel chamber on a turbo pump, with a helium leak detector on its exhaust.",
          steps: [
            { do: "Close the valve and log the pressure for 5 minutes", see: "The pressure climbs in a straight line, 2 × 10⁻⁴ Pa each minute, and does not curve over. A straight line means a real leak." },
            { do: "Spray a puff of helium on the top flange", see: "Nothing. The leak detector's helium reading stays at its background. Helium is small and fast, so it finds any hole within seconds." },
            {
              do: "Spray a puff on the side window's seal",
              ask: "The helium reading jumps a thousand times in two seconds. What have you found?",
              replies: ["Outgassing from the window", "The leak, at the window's seal", "A fault in the detector"],
              right: 1,
              why: "Only gas coming in from outside can carry helium inside. The jump, timed to your spray, places the leak at that seal. Spray top first and work down, since helium rises.",
            },
            { do: "Replace the O-ring, wearing clean nitrile gloves", see: "The old ring has a hair across it. With a new ring and a clean flange the rise flattens into a slow curve: outgassing, which a bake will cure." },
          ],
          record: "Sketch the two rate-of-rise curves, leak and outgassing, and label which is which.",
          after: "A straight line is a leak, a curve is the walls. Helium tells you where. A single hair can hold a chamber off its base pressure for days.",
        },
      },
      {
        say: "Most leaks are boring. A few places to look first, in the order a technician checks them.",
        board: {
          title: "Where leaks hide",
          lines: [
            "O-ring seals: hair, dust, a nick or a twist",
            "Flanges: a bolt left loose or tightened unevenly",
            "Feedthroughs: wires and windows",
            "Welds and fittings that were bent",
          ],
        },
      },
      { say: "And a few habits that stop them. Wear clean nitrile gloves inside the chamber. Wipe seals with isopropyl alcohol. Never leave a fingerprint on a seal." },
      { say: "Cold has its own budget. Every warm surface that a cold part can see shines heat at it. That radiation often outweighs everything else." },
      {
        say: "Radiation goes as the fourth power of temperature, so the warm side wins. A shiny surface has low emissivity ε and takes in little.",
        board: {
          title: "Keeping cold things cold",
          lines: [
            "Radiation:  P = ε σ A (T_hot⁴ − T_cold⁴)",
            "σ = 5.67 × 10⁻⁸ W/(m²·K⁴)",
            "Polished or gold-plated surfaces: small ε",
            "A 77 K shield stops room-temperature light",
          ],
        },
      },
      {
        solve: {
          title: "Radiant heat on a cold plate",
          prompt: "A 0.010 m² plate at 77 K faces a room-temperature wall at 300 K. The plate is polished, ε = 0.05. Using P = εσA(T_hot⁴ − T_cold⁴) with σ = 5.67 × 10⁻⁸ W/(m²·K⁴), find the heat load in watts.",
          answer: 0.229,
          tolerance: 0.005,
          unit: "W",
          hints: [
            "300⁴ = 8.10 × 10⁹ and 77⁴ = 3.52 × 10⁷. Their difference is 8.065 × 10⁹.",
            "0.05 × 5.67e-8 × 0.010 × 8.065e9.",
          ],
          solution: "T_hot⁴ − T_cold⁴ = 8.10e9 − 0.0352e9 = 8.065e9 K⁴. P = 0.05 × 5.67e-8 × 0.010 × 8.065e9 = 0.229 W. A black plate (ε = 1) would take 4.6 W, twenty times more.",
          after: "A quarter of a watt. Each watt boils off about 22 mL of liquid nitrogen an hour, so polish pays.",
        },
      },
      { say: "Radiation is not the only path in. Wires and supports carry heat by conduction too. Use thin, long, low-conductivity wires, such as phosphor bronze." },
      {
        check: {
          ask: "Your cold stage runs warmer than planned. Which fix most cuts the radiant heat on it?",
          replies: ["A shield at 77 K around it", "A thicker wire to its sensor", "More room-temperature light", "A larger cold plate"],
          right: 0,
          why: "The stage now sees 77 K, not 300 K. Since heat goes as T⁴, 77⁴ is about 230 times less than 300⁴. Shields are why cryostats look like nested cans.",
        },
      },
      {
        explain: {
          ask: "In your own words: how does a rate-of-rise test tell a leak from outgassing?",
          look: ["straight", "curve", "steady", "walls", "valve"],
          model: "Close the valve to the pump and watch the pressure. A leak lets gas in at a steady rate, so the rise is a straight line. Outgassing slows as the walls empty, so the rise curves over.",
        },
      },
      { pause: PAUSE },
      { say: "Pump times, conductance, leaks, heat loads: four sums and a helium can. Next: fitting data and judging whether a fit is any good." },
    ],
    recap: [
      "Rough pump-down time is t = (V/S) ln(p₀/p); conductance combines with pump speed as 1/S_eff = 1/S + 1/C.",
      "In a rate-of-rise test a leak climbs in a straight line, outgassing curves over. Helium sprayed from the top finds a leak.",
      "Radiant heat P = εσA(T_hot⁴ − T_cold⁴) often dominates a cold part; low emissivity and a 77 K shield cut it.",
      "Clean gloves, clean O-rings and clean flanges: a single hair can spoil a vacuum.",
    ],
    words: [
      { term: "pumping speed", means: "the volume of gas a pump removes each second, in liters per second" },
      { term: "conductance", means: "how easily gas flows through a pipe, in liters per second" },
      { term: "rate-of-rise test", means: "closing a chamber off from its pump to watch how its pressure climbs" },
      { term: "helium leak detector", means: "an instrument that senses helium, sprayed outside, coming in through a leak" },
      { term: "emissivity", means: "how well a surface radiates and absorbs heat, from 0 (mirror) to 1 (black)" },
      { term: "radiation shield", means: "a cooled metal shell that hides a cold part from warm surfaces" },
    ],
    homework: {
      deed: "Measure how a cold drink warms, and compare two curves",
      how: "Take a glass of ice water from the fridge and an inexpensive kitchen thermometer. Read its temperature every 5 minutes for an hour and write the times and readings in a spreadsheet. Plot temperature against time. Then repeat with the same glass wrapped in aluminum foil, shiny side out, or in a towel. Compare the two curves and write two sentences on what slowed the heat coming in.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: "ep303-8",
    title: "Fitting data and judging the fit",
    minutes: 14,
    goals: [
      "Combine measurements with a weighted mean",
      "Judge a fit by its residuals and its reduced chi-squared",
      "Deal honestly with a reading that looks wrong",
    ],
    steps: [
      {
        say: "Last lesson of Practice. Data rarely comes as one number. You fit a line, combine results and decide whether the fit is honest.",
        board: {
          title: "EP 303 · Lesson 8: Fits you can trust",
          lines: [
            "The weighted mean",
            "Least squares and residuals",
            "Reduced chi-squared",
            "Outliers: keep, flag, explain",
          ],
        },
      },
      { say: "Two labs measure g: 9.79 ± 0.02 and 9.83 ± 0.04 m/s². A plain average treats them as equal. But the first is better, so it should count more." },
      {
        say: "Weight each value by one over its uncertainty squared. The combined uncertainty is smaller than either one.",
        board: {
          title: "The weighted mean",
          lines: [
            "w = 1 / σ²  for each value",
            "mean = Σ(w x) / Σw",
            "σ_mean = 1 / √(Σw)",
            "Only for results that agree within uncertainty",
          ],
        },
      },
      {
        solve: {
          title: "Combining two values of g",
          prompt: "Combine g₁ = 9.79 ± 0.02 m/s² and g₂ = 9.83 ± 0.04 m/s² in a weighted mean, with weights w = 1/σ². What is the mean, in m/s²? Give three decimal places.",
          answer: 9.798,
          tolerance: 0.002,
          unit: "m/s²",
          hints: [
            "w₁ = 1/0.02² = 2,500 and w₂ = 1/0.04² = 625.",
            "mean = (9.79 × 2500 + 9.83 × 625) / 3125.",
          ],
          solution: "w₁ = 2,500, w₂ = 625, Σw = 3,125. Mean = (24,475 + 6,143.75) / 3,125 = 9.798 m/s². σ = 1/√3125 = 0.018. So g = 9.798 ± 0.018 m/s².",
          after: "The better value pulled the mean close to it, and the result beats both. That is the reward for honest error bars.",
        },
      },
      { say: "Now a fit. Least squares finds the line that makes the squared distances of the points from it smallest. A spreadsheet does it in one step." },
      {
        say: "Use the weighted mean only when the values agree. If they differ by many error bars, averaging hides a problem you should go and find.",
        board: {
          title: "Before you combine",
          lines: [
            "Gap between values ÷ combined σ",
            "Under about 2: combine them",
            "Over about 3: find the systematic first",
            "Never average away a disagreement",
          ],
        },
      },
      { say: "Never trust a fit by its line alone. Plot the residuals: each point's distance from the line. Good residuals scatter with no pattern." },
      {
        say: "Reduced chi-squared tells you if the scatter fits your error bars. Near one is good. Far above one, the line or the error bars are wrong.",
        board: {
          title: "Reduced chi-squared",
          lines: [
            "χ² = Σ ((y − fit) / σ)²",
            "degrees of freedom = N points − fitted parameters",
            "χ²_ν = χ² / degrees of freedom",
            "≈ 1 good · ≫ 1 bad model or too-small σ · ≪ 1 σ too big",
          ],
        },
      },
      {
        solve: {
          title: "Reduced chi-squared of a line",
          prompt: "You fit a straight line (two parameters, slope and intercept) to 10 points. The sum χ² = Σ((y − fit)/σ)² comes to 18.4. What is the reduced chi-squared?",
          answer: 2.3,
          tolerance: 0.05,
          hints: [
            "Degrees of freedom = 10 − 2 = 8.",
            "χ²_ν = 18.4 / 8.",
          ],
          solution: "Degrees of freedom = N − parameters = 10 − 2 = 8. χ²_ν = 18.4 / 8 = 2.3. The points scatter more than their error bars allow: either the error bars are too small, or a straight line is the wrong model.",
          after: "2.3 is a flag, not a verdict. Now look at the residuals to learn which it is.",
        },
      },
      {
        check: {
          ask: "Your residuals form a smile: high at both ends, low in the middle. What does that tell you?",
          replies: ["The error bars are too big", "A straight line is the wrong shape", "The data is perfect", "You need fewer points"],
          right: 1,
          why: "A pattern in residuals means the model misses something real, here a curve. Error bars that are too small make the scatter look larger, not shaped. Try adding a squared term.",
        },
      },
      { say: "The smile is a classic. A thermistor's resistance against temperature is a curve, not a line. Fit the right shape, or fit only a short straight piece." },
      { say: "Last, the reading that looks wrong. Never delete it quietly. Check the notebook: a bumped table, a wrong range, a typo. If you find a cause, flag it." },
      { say: "If you find no cause, keep it and report the fit both ways. Deleting points until the fit looks good is how false discoveries are made." },
      {
        check: {
          ask: "One of 20 points sits far from your line, and your notebook says nothing odd happened. What should you do?",
          replies: ["Delete it; it spoils the fit", "Keep it, and report the fit with and without it", "Change its error bar to make it fit", "Repeat only that point until it agrees"],
          right: 1,
          why: "With no cause on record you cannot justify removing it. Report both fits so a reader can judge. Retaking only the odd point until it agrees is a quiet way of choosing your answer.",
        },
      },
      { say: "Write every decision in your notebook as you make it: what you fit, which points, and why. Six months on, that is the only record anyone will trust." },
      {
        note: {
          prompt: "Write your own rule for outliers in two lines: when you may drop a point, and what you must write down when you do.",
          example: "Drop only with a recorded cause. Note the point, the cause and the fit both ways.",
        },
      },
      { pause: PAUSE },
      { say: "That ends Practice. Next unit, On the Job: you take requests from a lab manager and do the work the way it is done for pay." },
    ],
    recap: [
      "A weighted mean uses w = 1/σ²; its uncertainty is 1/√Σw, smaller than any one input.",
      "Judge a fit by its residuals: random scatter is good, a pattern means the model is missing something.",
      "Reduced chi-squared is χ² over degrees of freedom (points minus parameters); near 1 is a good fit.",
      "Never drop a point without a recorded cause. With none, report the fit with and without it.",
    ],
    words: [
      { term: "weighted mean", means: "an average in which more precise values count more, weighted by 1/σ²" },
      { term: "least squares", means: "fitting a curve by making the sum of squared distances to the data smallest" },
      { term: "residual", means: "the difference between a data point and the fitted value at that point" },
      { term: "reduced chi-squared", means: "χ² divided by degrees of freedom; near 1 when the fit matches the error bars" },
      { term: "degrees of freedom", means: "the number of data points minus the number of fitted parameters" },
      { term: "outlier", means: "a point far from the rest, which must be explained, not hidden" },
    ],
    homework: {
      deed: "Fit a line to your own data and plot the residuals",
      how: "Use data you took: the pendulum from lesson 4 at several string lengths, or the warming drink from lesson 7. In a free spreadsheet (Google Sheets or LibreOffice), plot it, add a linear trendline, and compute each point's residual in a new column. Plot the residuals against x. Write two sentences: do they scatter at random or show a pattern, and what does that say about your model?",
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job (lessons 9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: "ep303-9",
    title: "A sensor for a client: specify, buy, calibrate",
    minutes: 14,
    goals: [
      "Turn a client's request into a sensor specification",
      "Size a strain-gauge bridge and its amplifier",
      "Read a calibration certificate and know what traceable means",
    ],
    steps: [
      {
        say: "Welcome to On the Job. From now on each lesson starts with a request, the way work arrives in a real lab. Here is today's.",
        board: {
          title: "EP 303 · Lesson 9: The request",
          lines: [
            "From: the test lab manager",
            "\"We shake an aluminum bracket to see if it cracks.",
            "Can you measure the strain on it? Up to 500",
            "microstrain, about 200 Hz. Budget: modest.\"",
          ],
        },
      },
      { say: "Before you choose anything, pin down what is really wanted. A vague request bought quickly is the most expensive mistake in a lab." },
      {
        say: "Ask five questions, and write the answers into a one-page specification. The client signs off on it before you spend a dollar.",
        board: {
          title: "Five questions for a client",
          lines: [
            "Range: the largest value to measure",
            "Resolution and accuracy: the smallest that matters",
            "Bandwidth: how fast it changes",
            "Environment: heat, wet, vibration, noise",
            "Budget and deadline",
          ],
        },
      },
      { say: "Datasheets list typical and maximum values. Design to the maximum. Typical is what most units do; maximum is what yours is promised to do." },
      { say: "For strain the classic answer is a metal foil strain gauge, glued to the part. Stretch it and its resistance rises in proportion." },
      {
        say: "The change is tiny, so the gauge sits in a Wheatstone bridge. With one active gauge, a quarter bridge, the output is easy to estimate.",
        board: {
          title: "The quarter bridge",
          lines: [
            "ΔR / R = GF × ε   (gauge factor GF ≈ 2 for foil)",
            "V_out ≈ V_ex × GF × ε / 4",
            "ε in strain: 500 microstrain = 500 × 10⁻⁶",
            "Half bridge: a second gauge cancels temperature",
          ],
        },
      },
      {
        solve: {
          title: "Output of a quarter bridge",
          prompt: "A foil gauge with gauge factor 2.0 sits in a quarter bridge excited at 5.0 V. Using V_out ≈ V_ex × GF × ε / 4, what is the bridge output at the full 500 microstrain, in millivolts?",
          answer: 1.25,
          tolerance: 0.01,
          unit: "mV",
          hints: [
            "500 microstrain = 500 × 10⁻⁶ = 5 × 10⁻⁴.",
            "5.0 × 2.0 × 5e-4 / 4 = ? volts. Then turn volts into millivolts.",
          ],
          solution: "V_out = 5.0 × 2.0 × 5 × 10⁻⁴ / 4 = 1.25 × 10⁻³ V = 1.25 mV at full scale. A gain of 1,000 brings it to 1.25 V, a good fit for a ±2.5 V data acquisition input.",
          after: "A millivolt and a quarter at full scale. Now you know how much gain to buy, and how quiet it must be.",
        },
      },
      { say: "Glue matters as much as the gauge. Clean the spot, use the maker's adhesive, let it cure. A poor bond reads less strain than is really there." },
      { say: "So the amplifier needs a gain near 1,000, a bandwidth above 200 Hz, and noise well under a microvolt. A bridge amplifier module does all three." },
      {
        check: {
          ask: "The bracket warms by 10 °C during the test, and the strain reading drifts with it. What is the standard fix?",
          replies: ["A bigger excitation voltage", "A half bridge with a second gauge", "A faster sampling rate", "A longer cable"],
          right: 1,
          why: "A second gauge in the bridge, on an unstrained piece of the same metal or on the opposite face, sees the same heat. The two resistance changes cancel, while the strain does not.",
        },
      },
      {
        lab: {
          title: "A strain gauge on a cantilever",
          at: 0,
          intro: "Come to the demonstration table. Ellis has glued a foil gauge to an aluminum ruler clamped as a cantilever, wired into a quarter bridge.",
          steps: [
            { do: "Balance the bridge and zero the reading", see: "The meter reads 0.00 mV. Balancing first means you read only the change, not the gauge's small mismatch from the other resistors." },
            { do: "Hang 200 g at the tip", see: "The reading steps to 0.62 mV and holds. Lift the weight and it returns to zero. A gauge that returns to zero is well glued." },
            {
              do: "Hang 400 g at the tip",
              ask: "If the gauge is linear, what should the reading be now?",
              replies: ["0.62 mV", "1.24 mV", "2.48 mV"],
              right: 1,
              why: "Twice the weight bends the beam twice as much, so twice the strain and twice the output. Checking two loads is the quickest test of linearity.",
            },
            { do: "Warm the ruler with a hand for a minute", see: "With no weight, the zero creeps up 0.05 mV. Temperature looks like strain to a quarter bridge. This is why a half bridge is worth its second gauge." },
          ],
          record: "Write your readings at 0, 200 and 400 g and the drift from your hand. Is the gauge linear?",
          after: "That ruler is a real load cell in miniature. Every bathroom scale and truck scale is built on this bridge.",
        },
      },
      {
        say: "Last, calibration. A sensor's number only means something if it was compared with a better one, which was compared with a better one still.",
        board: {
          title: "Calibration and traceability",
          lines: [
            "Traceable: an unbroken chain back to national standards",
            "In the U.S. that chain ends at NIST",
            "Accredited labs work to ISO/IEC 17025",
            "A certificate: date, readings, uncertainty, standards used",
          ],
        },
      },
      { say: "Read a certificate for three things: the uncertainty it states, the date, and whether the lab is accredited. Most labs recalibrate once a year." },
      {
        check: {
          ask: "A client asks if your strain readings are traceable. What do you need to show?",
          replies: ["The gauge's brand name", "A calibration certificate linking it to national standards", "A photo of the setup", "The price paid"],
          right: 1,
          why: "Traceability is a documented chain of calibrations, each with a stated uncertainty, back to national standards such as NIST's. The certificate is that document.",
        },
      },
      { say: "Then tell the client what you chose and why, in plain words, before you buy. One short email saves a month of crossed wires." },
      {
        note: {
          prompt: "Draft the first two sentences of an email to the manager recommending the setup: the sensor, the amplifier and the one risk you see.",
          example: "I suggest two foil strain gauges in a half bridge, with a 1,000× bridge amplifier. The main risk is the glue joint under vibration.",
        },
      },
      { pause: PAUSE },
      { say: "Specify, size, calibrate, tell. Next time: the rules that keep you and your colleagues safe at the bench." },
    ],
    recap: [
      "Turn a request into a signed one-page spec: range, resolution and accuracy, bandwidth, environment, budget and deadline.",
      "A quarter bridge gives V_out ≈ V_ex × GF × ε / 4: about 1.25 mV for 500 microstrain at 5 V. A half bridge cancels temperature drift.",
      "Design to a datasheet's maximum values, not its typical ones.",
      "Traceable means a documented chain of calibrations back to national standards; accredited labs follow ISO/IEC 17025.",
    ],
    words: [
      { term: "specification", means: "a written list of what a measurement must do, agreed before buying" },
      { term: "strain gauge", means: "a foil resistor glued to a part, whose resistance rises as the part stretches" },
      { term: "gauge factor", means: "the fractional change in resistance per unit of strain, about 2 for foil" },
      { term: "Wheatstone bridge", means: "four resistors in a diamond that turn a small resistance change into a voltage" },
      { term: "traceability", means: "an unbroken, documented chain of calibrations back to national standards" },
      { term: "calibration certificate", means: "a lab's record of an instrument's readings against a standard, with their uncertainty" },
    ],
    homework: {
      deed: "Write a one-page sensor specification for a real need",
      how: "Pick something you would like to measure at home or work: a fridge's temperature over a week, the noise level in your street, a plant's soil moisture. Answer the five questions on one page: range, resolution and accuracy, bandwidth, environment, budget. Then find one real sensor or logger online whose datasheet meets it, and note the line in its datasheet that proves each point. Save the page.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: "ep303-10",
    title: "Safety at the bench: lasers, cryogens, vacuum",
    minutes: 14,
    goals: [
      "Read a laser's class and choose eyewear by its optical density",
      "Handle liquid nitrogen and judge the risk of oxygen loss",
      "Know the vacuum and electrical hazards and how to report a near miss",
    ],
    steps: [
      {
        say: "Today's request comes from the lab's safety officer: a new student starts Monday, and you will walk her through the hazards. So learn them cold.",
        board: {
          title: "EP 303 · Lesson 10: Safety at the bench",
          lines: [
            "Lasers: classes and eyewear",
            "Cryogens: cold burns and lost oxygen",
            "Vacuum and high voltage",
            "Near misses: report them",
          ],
        },
      },
      { say: "Lasers first. In the U.S. labs follow the ANSI Z136.1 standard, and every lab with powerful lasers has a laser safety officer. Training comes first." },
      {
        say: "A laser's class is on its label. It tells you how much it can harm an eye, and so what rules apply.",
        board: {
          title: "Laser classes",
          lines: [
            "1: safe in normal use · 2: visible, under 1 mW",
            "3R: up to 5 mW, avoid direct viewing",
            "3B: up to 0.5 W, direct beam injures the eye",
            "4: over 0.5 W: eye, skin and fire hazard",
          ],
        },
      },
      { say: "Most laser eye injuries happen during alignment, from a stray reflection, not from the main beam. So the rules are mostly about where light might go." },
      { say: "Goggles are rated by optical density at a wavelength. Each step of OD cuts the light ten times. OD 3 passes one thousandth." },
      {
        solve: {
          title: "Eyewear for a 2 W laser",
          prompt: "A 2.0 W laser must be cut to below 1.0 mW at your eye. Optical density is OD = log₁₀(incident power ÷ allowed power). What is the smallest OD that does it? Give one decimal place.",
          answer: 3.3,
          tolerance: 0.05,
          hints: [
            "Incident ÷ allowed = 2.0 W ÷ 0.001 W = 2,000.",
            "log₁₀(2000) = 3.30.",
          ],
          solution: "OD = log₁₀(2.0 / 0.001) = log₁₀(2000) = 3.3. Buy goggles rated OD 4 or more at the laser's own wavelength. The real requirement comes from ANSI Z136.1 and your laser safety officer.",
          after: "OD 3.3 at least, at the right wavelength. A pair rated OD 7 for green is worth nothing for an infrared beam.",
        },
      },
      {
        check: {
          ask: "Which habit most reduces the risk of a stray laser reflection reaching an eye?",
          replies: ["Keeping the beam below eye level and taking off watches and rings", "Turning the room lights off", "Looking along the beam to align it", "Using a brighter laser so it is easy to see"],
          right: 0,
          why: "Most laser eye injuries come from stray reflections during alignment. Keep beams level and low, block stray beams, and never look along a beam. Shiny jewelry makes surprise mirrors.",
        },
      },
      {
        say: "Now cryogens. Liquid nitrogen is at 77 K. It burns skin like a hot stove, and it boils into a huge volume of gas.",
        board: {
          title: "Liquid nitrogen",
          lines: [
            "77 K: face shield, loose cryogenic gloves",
            "1 L of liquid makes about 694 L of gas at 20 °C",
            "Never seal it in a closed container",
            "Oxygen below 19.5% is oxygen-deficient (OSHA)",
          ],
        },
      },
      { say: "Pour slowly into a Dewar, a vacuum flask made for cryogens. Never use a sealed bottle: the boiling gas has nowhere to go, and the bottle can burst." },
      { say: "The quiet danger is oxygen. Nitrogen has no smell, and low oxygen gives no warning. People faint without feeling short of breath." },
      {
        solve: {
          title: "Oxygen after a spill",
          prompt: "A small closed room holds 30 m³ of air at 20.9% oxygen. 10 L of liquid nitrogen spills and boils into 6.94 m³ of gas, pushing that much air out of the room. What percent oxygen is left?",
          answer: 16.1,
          tolerance: 0.1,
          unit: "%",
          hints: [
            "Air left in the room = 30 − 6.94 = 23.06 m³.",
            "Oxygen % = 20.9 × 23.06 / 30.",
          ],
          solution: "23.06 m³ of air remains, now mixed into 30 m³. Oxygen = 20.9% × 23.06/30 = 16.1%. That is well below OSHA's 19.5%. Use LN₂ only in ventilated rooms with an oxygen monitor.",
          after: "Ten liters, one small room, and the air is unsafe. That is why rooms that store cryogens have oxygen alarms.",
        },
      },
      {
        lab: {
          title: "A safety walk at the laser bench",
          at: 2,
          intro: "Come to the laser bench. Priya will walk you round it as you will walk the new student. Read everything before you touch anything.",
          steps: [
            { do: "Read the sign on the door", see: "Class 4, 532 nm, 2 W. The door has an interlock: open it while the laser is on and the shutter closes. Never defeat an interlock." },
            {
              do: "Pick up a pair of goggles",
              ask: "Its label reads OD 5 at 1064 nm and OD 1 at 532 nm. Is it right for this laser?",
              replies: ["Yes, OD 5 is plenty", "No: at 532 nm it is only OD 1", "Yes, any laser goggles work"],
              right: 1,
              why: "Eyewear is rated wavelength by wavelength. At 532 nm this pair cuts the beam only ten times, far too little for 2 W. Always check the OD at your laser's wavelength.",
            },
            { do: "Trace the beam path, head well above beam height", see: "The beam runs at waist height, boxed in, and ends in a black beam dump. Every mirror mount is tight. A loose mount is how a beam leaves the table." },
            { do: "Find the emergency stop and the logbook", see: "A red button by the door cuts power to the laser. The logbook records each use and each incident. A near miss goes in it the same day." },
          ],
          record: "List the three things you would point out first to a new student at this bench.",
          after: "Interlock, the right goggles and a contained beam: three things that save eyes. Teach them first.",
        },
      },
      {
        say: "Every chemical and cryogen in a U.S. lab comes with a Safety Data Sheet. Read the SDS before first use, and know where the lab's copies are kept.",
        board: {
          title: "Before you start any new task",
          lines: [
            "Training done and signed",
            "SDS read for every material",
            "Protective gear for the hazard",
            "Emergency stop, exits and phone known",
          ],
        },
      },
      { say: "Vacuum has its own hazards. A glass bell jar can implode under a ton of air, so keep its guard on. Never vent a chamber with your face at the window." },
      { say: "Detectors often run on high voltage: a photomultiplier wants a thousand volts or more. Turn it off before you touch a cable, and keep one hand away." },
      {
        check: {
          ask: "A colleague nearly drops a Dewar of liquid nitrogen, but no one is hurt. What should happen next?",
          replies: ["Nothing, since no one was hurt", "Report the near miss, so the cause can be fixed", "Keep it quiet to protect the colleague", "Ban liquid nitrogen"],
          right: 1,
          why: "A near miss is free information about a future accident. Labs ask you to report it without blame so the cause, a bad grip or a crowded path, can be fixed before someone is hurt.",
        },
      },
      {
        explain: {
          ask: "In your own words: why is liquid nitrogen dangerous even when no one touches it?",
          look: ["boils", "gas", "oxygen", "room", "ventilated"],
          model: "It boils into about 700 times its volume of nitrogen gas, which pushes the air out of a room. The oxygen falls without any smell or warning, and people can faint, so use it only with ventilation and an oxygen monitor.",
        },
      },
      { pause: PAUSE },
      { say: "Safe labs are the productive ones. Next: running a long measurement on a data acquisition system, and keeping records anyone can trust." },
    ],
    recap: [
      "U.S. labs follow ANSI Z136.1 for lasers. Class 3B and 4 beams injure eyes; choose goggles by OD at the laser's own wavelength.",
      "OD = log₁₀(incident ÷ allowed power): cutting 2 W to 1 mW needs at least OD 3.3.",
      "Liquid nitrogen burns skin and makes about 694 times its volume of gas; below 19.5% oxygen the air is unsafe.",
      "Guard glass vacuum vessels, respect high voltage, never defeat an interlock, and report near misses.",
    ],
    words: [
      { term: "laser class", means: "a laser's hazard rating, from 1 (safe) to 4 (eye, skin and fire hazard)" },
      { term: "optical density", means: "how much eyewear cuts light: each unit of OD cuts it ten times" },
      { term: "interlock", means: "a switch that shuts a laser off when a door or cover is opened" },
      { term: "beam dump", means: "a dark absorber that safely stops a laser beam at the end of its path" },
      { term: "cryogen", means: "a very cold liquefied gas, such as liquid nitrogen or helium" },
      { term: "oxygen-deficient", means: "air with less than 19.5% oxygen, unsafe to breathe (OSHA)" },
      { term: "near miss", means: "an event that could have caused harm but did not, reported so it can be fixed" },
    ],
    homework: {
      deed: "Write a one-page safety sheet for a device in your home",
      how: "Pick a device you own with a real hazard: a laser pointer (read its class on the label), a pressure cooker, or a space heater. Find its manual online. Write one page: the hazard, what it can do to a person, the three rules that prevent it, and what to do if something goes wrong. Do not test the hazard. Save or print the page.",
      link: "https://www.osha.gov/laser-hazards",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: "ep303-11",
    title: "A week-long data run: DAQ, grounds and records",
    minutes: 14,
    goals: [
      "Plan a data acquisition run: rate, channels and storage",
      "Find and break a ground loop",
      "Keep raw data and records that others can trust",
    ],
    steps: [
      {
        say: "Today's request: log eight sensors on a test rig for a week, then hand the data to an analyst you have never met. Let us plan it like a professional.",
        board: {
          title: "EP 303 · Lesson 11: A long data run",
          lines: [
            "Sampling rate and anti-alias filters",
            "Storage: how much data, where",
            "Grounding and differential inputs",
            "Raw data, metadata, notebook",
          ],
        },
      },
      { say: "The hardware is a data acquisition unit, a DAQ: a box of ADCs on a USB or network cable. It is run by a program, often Python or LabVIEW." },
      { say: "Choose the rate from the physics. Sample at least twice the highest frequency, in practice five to ten times, behind an anti-alias filter." },
      {
        say: "Then do the storage sum before you start. A full disk on day three ruins a week-long test.",
        board: {
          title: "How much data?",
          lines: [
            "bytes = channels × samples/s × bytes each × seconds",
            "A 16-bit sample is 2 bytes",
            "Save in chunks: one file per hour",
            "Two copies, in two places",
          ],
        },
      },
      {
        solve: {
          title: "Data from one hour",
          prompt: "You log 8 channels at 10,000 samples per second each, 2 bytes per sample. How many megabytes is one hour of raw data? Use 1 MB = 10⁶ bytes.",
          answer: 576,
          tolerance: 1,
          unit: "MB",
          hints: [
            "Bytes per second = 8 × 10,000 × 2 = 160,000.",
            "Multiply by 3,600 seconds, then divide by 10⁶.",
          ],
          solution: "8 × 10,000 × 2 = 160,000 bytes each second. × 3,600 s = 576,000,000 bytes = 576 MB an hour. A week is 168 hours: about 97 GB. Plan the disk and the backup before you press start.",
          after: "Nearly a hundred gigabytes for the week. Now you know to ask for a bigger drive, or a slower rate on the slow channels.",
        },
      },
      { say: "Channels need not share a rate. A temperature changes over minutes; a vibration over milliseconds. Log slow ones at 10 a second and save the disk." },
      { say: "Next, grounds. When two instruments are each grounded through their own plugs, a loop forms. Mains magnetic fields drive a current round it: hum." },
      {
        say: "The cure is to break the loop or ignore it. A differential input measures the difference between two wires, so hum common to both cancels.",
        board: {
          title: "Single-ended or differential",
          lines: [
            "Single-ended: signal against the DAQ's ground",
            "Differential: signal wire against its own return",
            "Common hum on both wires cancels",
            "Ground each shield at one end only",
          ],
        },
      },
      {
        lab: {
          title: "Hunting a ground loop",
          at: 0,
          intro: "Come to the demonstration table. Ellis has a sensor on a stand, a DAQ and a laptop, each plugged into a different outlet. Watch the trace.",
          steps: [
            { do: "Log the sensor with nothing changing", see: "A steady 60 Hz wobble of 3 mV rides on the reading. The sensor is quiet; the wobble is a ground loop through two outlets and the cable shield." },
            { do: "Lift the shield's connection at the sensor end", see: "The wobble falls to 0.5 mV. The shield is now grounded at one end only, so no loop current flows in it." },
            {
              do: "Switch the channel to a differential input",
              ask: "The wobble falls to 0.05 mV. Why does a differential input help?",
              replies: ["It samples faster", "Hum common to both wires cancels in the difference", "It adds gain to the signal only"],
              right: 1,
              why: "The DAQ now reads the voltage between the signal wire and its own return. Hum that rides on both equally drops out of the difference. That is common-mode rejection.",
            },
            { do: "Write the fix on the rig's label", see: "\"Ch 3 differential; shield grounded at DAQ end only.\" The next person who rewires it will know why, and will not bring the hum back." },
          ],
          record: "Write the hum at each step, and the one-line label you would leave on the rig.",
          after: "Sixty times less hum, with no new parts. Ground loops are the most common fault in any lab, so learn to spot their 60 Hz signature.",
        },
      },
      {
        check: {
          ask: "A trace shows a clean 60 Hz sine on top of your signal. What do you suspect first?",
          replies: ["Johnson noise", "A ground loop or mains pickup", "Shot noise", "An ADC with too few bits"],
          right: 1,
          why: "Johnson and shot noise have no frequency of their own. A clean 60 Hz line, or 50 Hz outside the Americas, is the fingerprint of mains: a ground loop or pickup from nearby wiring.",
        },
      },
      { say: "Now records. Never edit raw data. Save it as it came, read-only, and do every fix in an analysis script, so each change can be seen and undone." },
      {
        say: "Every file needs its metadata: what was measured, the units, the settings and when. A number without context is useless to the next person.",
        board: {
          title: "Records others can trust",
          lines: [
            "Raw files read-only; fixes live in scripts",
            "Times in ISO 8601, with the time zone",
            "Metadata: units, gains, filters, sensor serials",
            "Scripts in git; a dated lab notebook entry daily",
          ],
        },
      },
      { say: "Keep your analysis scripts in git, so every change has a date and a reason. Then the analyst can rerun your steps and get your numbers exactly." },
      { say: "Your lab notebook, paper or electronic, is the legal and scientific record. Date every entry, write as you go, and never tear out a page." },
      {
        check: {
          ask: "An analyst finds a spike in your raw data caused by a door slam you noted. What is the right way to remove it?",
          replies: ["Edit the raw file and delete the spike", "Remove it in the analysis script, citing your notebook entry", "Leave the spike and say nothing", "Re-run the whole week"],
          right: 1,
          why: "The raw file stays exactly as recorded. The script removes the spike in a step anyone can read, and the comment points to your notebook. Both the data and the decision survive.",
        },
      },
      {
        note: {
          prompt: "List the metadata you would save with each file of the week-long run. Aim for six items.",
          example: "Channel names, units, gains, filter cutoffs, sample rate, start time in ISO 8601, sensor serial numbers.",
        },
      },
      { pause: PAUSE },
      { say: "A good run is planned, grounded and recorded. Next: writing the result up with a proper uncertainty budget, as a client expects to read it." },
    ],
    recap: [
      "Sample at least twice the highest frequency, in practice five to ten times, behind an anti-alias filter.",
      "Do the storage sum first: 8 channels at 10 kS/s and 2 bytes is 576 MB an hour, about 97 GB a week.",
      "A clean 60 Hz trace means a ground loop or pickup: ground shields at one end and use differential inputs.",
      "Keep raw data read-only, fix it in scripts under version control, save metadata, and keep a dated notebook.",
    ],
    words: [
      { term: "DAQ", means: "a data acquisition unit: ADCs, inputs and timing, run from a computer" },
      { term: "ground loop", means: "a loop formed by two ground paths, in which mains fields drive a hum current" },
      { term: "differential input", means: "an input that measures the voltage between two wires, rejecting what they share" },
      { term: "common-mode rejection", means: "an input's ability to ignore a voltage present on both its wires" },
      { term: "metadata", means: "data about data: units, settings, times and sources saved with a file" },
      { term: "ISO 8601", means: "the international date and time format, such as 2026-03-14T09:30:00-05:00" },
    ],
    homework: {
      deed: "Plan a data run and set up its folder the right way",
      how: "Plan a real log you could run: your phone's sensor for an hour, or a smart thermometer for a week. On one page work out the rate, the file size and where two copies will live. Then make the folder: a raw folder you will not edit, an analysis folder, and a README.txt with the metadata (what, units, settings, start time in ISO 8601). Save a screenshot of the folder.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: "ep303-12",
    title: "The uncertainty budget and the results email",
    minutes: 14,
    goals: [
      "Build an uncertainty budget with Type A and Type B terms",
      "Combine them and state an expanded uncertainty at k = 2",
      "Write a short results email a manager can act on",
    ],
    steps: [
      {
        say: "Today's request: the manager wants the bracket's resonance frequency by Friday, with an uncertainty, in an email. We do it as accredited labs do.",
        board: {
          title: "EP 303 · Lesson 12: Reporting a result",
          lines: [
            "The GUM: the world's guide to uncertainty",
            "Type A and Type B terms",
            "Combined and expanded uncertainty",
            "The results email",
          ],
        },
      },
      { say: "Labs everywhere follow one guide: the GUM, the Guide to the Expression of Uncertainty in Measurement. NIST and every accredited lab use it." },
      {
        say: "It sorts uncertainties by how you found them, not by random or systematic. Type A from your own repeated data, Type B from anything else.",
        board: {
          title: "Type A and Type B",
          lines: [
            "Type A: statistics of your repeats:  s / √N",
            "Type B: certificates, specs, resolution",
            "Certificate at k = 2: divide its U by 2",
            "Resolution step d:  d / √12",
            "Spec of ±a, any value equally likely:  a / √3",
          ],
        },
      },
      { say: "Every term must become a standard uncertainty, one standard deviation, before you combine. Mixing a ±range with a deviation is a classic error." },
      { say: "Our resonance: ten repeated sweeps give a scatter, the frequency display shows steps of 0.1 Hz, and the clock behind it has a calibration certificate." },
      {
        say: "Then list the terms in a table and add them in quadrature. That table is the uncertainty budget, the heart of any calibration report.",
        board: {
          title: "Budget for the resonance (Hz)",
          lines: [
            "Repeats, s/√N (Type A):           0.030",
            "Display step 0.1 Hz, 0.1/√12:     0.029",
            "Clock certificate U = 0.05, k = 2: 0.025",
            "Combined u_c = √(sum of squares)",
          ],
        },
      },
      {
        solve: {
          title: "Combined and expanded uncertainty",
          prompt: "The three standard uncertainties are 0.030 Hz, 0.0289 Hz and 0.025 Hz. Combine them in quadrature to get u_c, then give the expanded uncertainty U = 2u_c (k = 2). What is U, in hertz?",
          answer: 0.097,
          tolerance: 0.002,
          unit: "Hz",
          hints: [
            "Squares: 0.000900 + 0.000835 + 0.000625 = 0.002360.",
            "u_c = √0.002360 = 0.0486. Double it.",
          ],
          solution: "u_c = √(0.030² + 0.0289² + 0.025²) = √(0.002360) = 0.0486 Hz. U = 2 × 0.0486 = 0.097 Hz. Report f = 212.43 ± 0.10 Hz (k = 2, about 95% coverage).",
          after: "Three similar terms, so no single fix halves the total. That is worth telling the manager too.",
        },
      },
      { say: "Look at the three terms side by side. None dominates, so improving only one barely helps. That is useful news for whoever pays for the next upgrade." },
      { say: "Why k = 2? For a roughly normal spread, two standard uncertainties cover about 95% of the likely values. Always say which k you used." },
      {
        check: {
          ask: "A calibration certificate says a clock's error is within U = 0.05 Hz at k = 2. What standard uncertainty goes in your budget?",
          replies: ["0.05 Hz", "0.025 Hz", "0.10 Hz", "0.029 Hz"],
          right: 1,
          why: "The certificate's U is already expanded by k = 2. Divide by 2 to get one standard uncertainty: 0.025 Hz. Using 0.05 would count it twice as large.",
        },
      },
      {
        check: {
          ask: "A frequency display reads in steps of 0.1 Hz. What standard uncertainty does that step add to your budget?",
          replies: ["0.1 Hz", "0.05 Hz", "0.029 Hz", "0.010 Hz"],
          right: 2,
          why: "A step of d hides any value within it equally, a rectangular spread of width d. Its standard deviation is d/√12 = 0.1/3.46 = 0.029 Hz.",
        },
      },
      { say: "Then think about the reader. A manager does not want the budget first. She wants to know whether the bracket is safe to test, and how sure you are." },
      { say: "Now the email. A manager reads the first two lines and decides. So lead with the answer, then the confidence, then what limits it and what next." },
      {
        say: "Keep it short. Attach the budget and data for anyone who wants to check. Never write that a measurement proves something; say what it shows.",
        board: {
          title: "A results email",
          lines: [
            "1. The answer, with ± and units",
            "2. How sure, and what k means",
            "3. What limited it",
            "4. What you suggest next; what is attached",
          ],
        },
      },
      {
        code: {
          title: "The results email",
          kind: "write",
          prompt: "Write the email to the manager: the resonance is 212.43 ± 0.10 Hz (k = 2). Lead with the answer, say what limited it and what you suggest next, in 50 to 130 words.",
          starter: "",
          tests: [
            { name: "50 to 130 words", words: [50, 130] },
            { name: "Three to eight sentences", sentences: [3, 8] },
            { name: "Gives the value with ±", uses: "212\\.43\\s*±\\s*0\\.10" },
            { name: "Names the coverage (k = 2 or 95%)", uses: "k\\s*=\\s*2|95\\s*%" },
            { name: "Says what limited it", uses: "limit|largest|biggest|dominat", flags: "i" },
            { name: "Does not claim to prove anything", lacks: "\\bprove", flags: "i" },
          ],
          hints: [
            "Open with the number itself: \"The bracket's resonance is 212.43 ± 0.10 Hz (k = 2, about 95% coverage).\"",
            "Then one sentence on what limited it (three similar terms: repeats, display step, clock), one on what you suggest, and one on what is attached.",
          ],
          solution: "Hi Dana,\n\nThe bracket's resonance is 212.43 ± 0.10 Hz (k = 2, about 95% coverage). Three terms of similar size limited it: the scatter of my repeats, the display's 0.1 Hz step and the clock's calibration. A finer frequency readout and more repeats would cut the total by about a third. That is accurate enough to compare with the 210 Hz design value, so I suggest we go ahead with the fatigue test. The budget and the raw data folder are attached.\n\nThanks,\nSam",
          review: "Look for the answer first, with ± and k; a plain sentence on what limited it; a next step; and no claim that the data proves anything.",
          after: "Answer first, confidence second, limits third. A manager can act on that in thirty seconds.",
        },
      },
      {
        explain: {
          ask: "In your own words: why must every term be turned into a standard uncertainty before you combine them?",
          look: ["standard", "deviation", "same", "quadrature", "range"],
          model: "Quadrature only works when every term is the same kind of number, one standard deviation. A ±range or a k = 2 value is bigger, so it must be divided down first or it counts too much.",
        },
      },
      { pause: PAUSE },
      { say: "That ends On the Job. Next unit is yours: one real experiment, planned, done, checked and shown, from your own home." },
    ],
    recap: [
      "The GUM sorts terms as Type A (statistics of repeats, s/√N) and Type B (certificates, specs, resolution).",
      "Turn each into a standard uncertainty: a certificate's U ÷ k, a resolution step ÷ √12, a ±a spec ÷ √3.",
      "Combine in quadrature for u_c, then report U = k u_c, usually k = 2 for about 95% coverage, and say so.",
      "A results email leads with the answer and ±, then what limited it, what next, and what is attached.",
    ],
    words: [
      { term: "GUM", means: "the Guide to the Expression of Uncertainty in Measurement, used by labs worldwide" },
      { term: "Type A uncertainty", means: "an uncertainty found by statistics of repeated measurements" },
      { term: "Type B uncertainty", means: "an uncertainty found by other means: certificates, specs, resolution" },
      { term: "standard uncertainty", means: "an uncertainty expressed as one standard deviation" },
      { term: "expanded uncertainty", means: "the combined standard uncertainty times a coverage factor k, often 2" },
      { term: "coverage factor", means: "the multiplier k; k = 2 covers about 95% of a normal spread" },
    ],
    homework: {
      deed: "Write an uncertainty budget and email for your pendulum",
      how: "Take your pendulum result from lesson 4. In a spreadsheet, build a budget: Type A for the period from your repeats, Type B for the ruler's resolution (step ÷ √12) and for your reaction time on the stopwatch. Combine them and give U at k = 2. Then write a four-sentence results email to a friend or classmate, answer first, and send it or save it as a draft.",
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project (lessons 13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: "ep303-13",
    title: "Your project: plan a speed-of-sound measurement",
    minutes: 14,
    goals: [
      "Define one measurement, its method and its target uncertainty",
      "Predict the result and the size of the signal before you measure",
      "Write a one-page plan with risks and safety",
    ],
    steps: [
      {
        say: "Welcome to Your Project. For four lessons you run one real experiment from start to finish, at home, and keep it. Today you plan it.",
        board: {
          title: "EP 303 · Lesson 13: Plan",
          lines: [
            "13 Plan · 14 Do · 15 Check and improve · 16 Show",
            "The project: measure the speed of sound",
            "Tools: two phones and a tape measure",
            "Target: better than 1% uncertainty",
          ],
        },
      },
      { say: "Why sound? Its speed is known well, so you can check yourself honestly. And measuring it to 1% with phones takes every skill from this class." },
      { say: "The method is the one used with the free phyphox app: its acoustic stopwatch starts on one loud sound and stops on the next, timed by the microphone." },
      {
        say: "Two phones, A and B, stand d meters apart. Clap by A: both start, B a little late. Clap by B: both stop, A a little late. The two times differ.",
        board: {
          title: "The two-phone method",
          lines: [
            "Clap at A: A starts at once, B starts d/v later",
            "Clap at B: B stops at once, A stops d/v later",
            "Δt_A − Δt_B = 2d / v",
            "So  v = 2d / (Δt_A − Δt_B)",
          ],
        },
      },
      { say: "Notice what the method does for you. Your reaction time never enters: the clap itself starts and stops both clocks. Good methods cancel errors." },
      {
        check: {
          ask: "Why does the two-phone method not depend on how fast you react?",
          replies: ["The phones guess your reaction time", "The sounds themselves start and stop both clocks", "Reaction time is too small to matter", "You average it away"],
          right: 1,
          why: "No hand presses a button. Each clap triggers both microphones; only the travel time between the phones differs. Designing an error out beats measuring it.",
        },
      },
      {
        say: "Now predict. In dry air the speed depends mainly on temperature. A good formula near room temperature is below.",
        board: {
          title: "Predict first",
          lines: [
            "v ≈ 331.3 + 0.606 × T   (m/s, T in °C)",
            "At 20 °C: about 343 m/s",
            "Planned time difference: 2d / v",
            "Measure the air temperature too",
          ],
        },
      },
      {
        solve: {
          title: "The signal you expect",
          prompt: "You plan d = 10.00 m on a day at 20 °C. Using v ≈ 331.3 + 0.606 × T, what time difference Δt_A − Δt_B = 2d/v do you expect, in milliseconds?",
          answer: 58.2,
          tolerance: 0.2,
          unit: "ms",
          hints: [
            "v = 331.3 + 0.606 × 20 = 343.4 m/s.",
            "2d/v = 20.00 / 343.4 s. Multiply by 1,000 for milliseconds.",
          ],
          solution: "v = 331.3 + 12.1 = 343.4 m/s. 2d/v = 20.00 / 343.4 = 0.0582 s = 58.2 ms. That is your signal. Every timing error is measured against it.",
          after: "Fifty-eight milliseconds. A phone samples sound 48,000 times a second, so it can time that to a small fraction of a percent.",
        },
      },
      { say: "Now the forecast budget. If each trigger is uncertain by half a millisecond, that is 0.9% of 58 ms. The tape over 10 m adds only 0.2%." },
      {
        say: "So timing is the weak link, and a longer distance shrinks it. Write that into the plan now, before you are out in a field.",
        board: {
          title: "Forecast budget",
          lines: [
            "Trigger timing: ±0.5 ms of 58 ms   ≈ 0.9%",
            "Distance: ±0.02 m of 10 m          ≈ 0.2%",
            "Temperature for the comparison",
            "Ten trials, then s / √10",
          ],
        },
      },
      {
        check: {
          ask: "Your forecast says timing gives 0.9% and distance 0.2%. Which change helps most?",
          replies: ["A better tape measure", "A longer distance between the phones", "Clapping more softly", "Using one phone instead of two"],
          right: 1,
          why: "The timing error stays about the same while 2d/v grows with d. Doubling d to 20 m halves timing's relative share. A better tape fixes the small term.",
        },
      },
      { say: "Plan for ten trials. With ten, the standard error is about a third of the scatter of one trial, enough to show whether you hit your target." },
      { say: "Safety and courtesy are part of the plan. Use an open, quiet place away from traffic, like an empty park path. Clap or knock two blocks of wood." },
      { say: "No firecrackers or starter pistols: they are loud enough to harm hearing and may be illegal where you are. A sharp clap is plenty for a phone." },
      {
        note: {
          prompt: "Write your plan in five lines: what you measure, the method, your prediction, your target uncertainty, and where you will do it safely.",
          example: "Speed of sound; two phones 10 m apart in phyphox; 343 m/s at 20 °C; under 1%; the empty path behind the library.",
        },
      },
      { pause: PAUSE },
      { say: "A plan you can hand to someone else is the first sign of a professional. Next time you go and do it, with a lab notebook open." },
    ],
    recap: [
      "One project in four steps: plan, do, check and improve, show. Yours measures the speed of sound with two phones.",
      "The two-phone method gives v = 2d / (Δt_A − Δt_B) and cancels reaction time by design.",
      "Predict before you measure: v ≈ 331.3 + 0.606T m/s, so about 58 ms of signal over 10 m at 20 °C.",
      "A forecast budget finds the weak link early: here timing, cured by a longer distance.",
    ],
    words: [
      { term: "measurand", means: "the exact quantity a measurement sets out to find" },
      { term: "acoustic stopwatch", means: "a timer that starts and stops on loud sounds picked up by a microphone" },
      { term: "forecast budget", means: "an uncertainty budget estimated before the measurement, to plan it" },
      { term: "target uncertainty", means: "the uncertainty a plan aims to reach, set before the work starts" },
      { term: "risk assessment", means: "a written look at what could go wrong and how to prevent it" },
    ],
    homework: {
      deed: "Write your one-page speed-of-sound plan and install phyphox",
      how: "Install the free phyphox app on your phone, and find a friend with a phone to help. Open its Acoustic Stopwatch and try it: clap to start, clap to stop. Then write one page: the measurand, the two-phone method, your prediction for the expected temperature, your forecast budget, the place (quiet, open, away from traffic) and the date you will do it. Save the page.",
      link: "https://phyphox.org/",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: "ep303-14",
    title: "Your project: take the data",
    minutes: 13,
    goals: [
      "Set up and run the measurement as planned",
      "Keep a lab notebook a stranger could follow",
      "Compute a first result from one trial",
    ],
    steps: [
      {
        say: "Today you do it. Most of a good day of data is decided before the first clap: a checklist, a notebook and a table ready to fill.",
        board: {
          title: "EP 303 · Lesson 14: Do",
          lines: [
            "Set up: measure d, note T and wind",
            "Test the triggers before real trials",
            "Ten trials, every number written at once",
            "Nothing erased: cross out, initial, explain",
          ],
        },
      },
      { say: "Bring a checklist: two charged phones, phyphox open on both, a tape of at least 20 m, a thermometer, the notebook, a pen, and your friend." },
      { say: "Measure d between the two phones' microphones, not their middles. On most phones the microphone is at the bottom edge. Check yours online." },
      { say: "Set each stopwatch's threshold so a clap triggers it but footsteps and voices do not. Too low a threshold is the most common failure of the day." },
      {
        lab: {
          title: "Two microphones and a scope",
          at: 0,
          intro: "Before the field, try the idea on the bench. Ellis has two microphones 1.00 m apart on a rail, both on a scope, and a clicker beside the first.",
          steps: [
            { do: "Click beside microphone 1 and freeze the trace", see: "Two sharp spikes. Microphone 2's spike comes later. The scope shows the time between them at a glance: this is your phones' job, done by hand." },
            {
              do: "Read the delay on the scope",
              ask: "The cursors read 2.91 ms over 1.00 m. What speed of sound is that?",
              replies: ["291 m/s", "344 m/s", "34.4 m/s"],
              right: 1,
              why: "v = d/t = 1.00 m / 0.00291 s = 344 m/s, right for a room at about 21 °C. Here one-way timing is fine, because the scope's clock is shared by both channels.",
            },
            { do: "Lower the scope's trigger level a long way", see: "Now it triggers on a cough, then on a footstep. The trace fills with false starts. A threshold set too low catches everything." },
            { do: "Set it just under the clap's height and repeat 5 times", see: "2.91, 2.92, 2.90, 2.91, 2.93 ms. A tidy spread of a few hundredths: the trigger now picks the same edge of each spike." },
          ],
          record: "Write the five delays, their mean and the speed it gives. What trigger setting worked?",
          after: "Same physics as your phones, on one clock. Trigger on the same edge every time, and the timing is clean.",
        },
      },
      {
        say: "In the field, keep a notebook page like this. Write each number the moment you read it. Memory rounds numbers off and swaps them.",
        board: {
          title: "Notebook table",
          lines: [
            "Date, place, time, air temperature, wind",
            "d = 10.00 ± 0.02 m (to the microphones)",
            "Trial | Δt_A (s) | Δt_B (s) | difference | note",
            "A missed trigger: write it, keep the line",
          ],
        },
      },
      {
        say: "Start each trial the same way, so the trials can be compared. A fixed routine keeps your own habits from adding scatter.",
        board: {
          title: "One trial, step by step",
          lines: [
            "Reset both stopwatches",
            "Clap once beside phone A",
            "Your friend claps once beside B",
            "Read both times; write them down at once",
          ],
        },
      },
      { say: "Wind matters. Sound rides the wind, faster one way and slower the other. The two-phone method sends sound both ways, so most of that cancels." },
      {
        check: {
          ask: "A breeze blows from phone A toward phone B. What happens to your result with the two-phone method?",
          replies: ["It is badly wrong", "Most of the effect cancels, since sound goes both ways", "It doubles the speed", "Only phone B is affected"],
          right: 1,
          why: "Sound from A to B is helped and from B to A is slowed by about the same amount. The method uses both trips, so to first order the wind cancels. Still, write the wind down.",
        },
      },
      {
        solve: {
          title: "Your first trial",
          prompt: "With d = 10.00 m, phone A reads Δt_A = 1.2384 s and phone B reads Δt_B = 1.1802 s. Using v = 2d / (Δt_A − Δt_B), what speed of sound do you find, in m/s?",
          answer: 343.6,
          tolerance: 0.3,
          unit: "m/s",
          hints: [
            "Δt_A − Δt_B = 1.2384 − 1.1802 = 0.0582 s.",
            "v = 20.00 / 0.0582.",
          ],
          solution: "The difference is 1.2384 − 1.1802 = 0.0582 s. v = 2 × 10.00 / 0.0582 = 343.6 m/s. The long times themselves do not matter: only their difference, because the gaps between claps cancel.",
          after: "One trial, one number. Nine more and you can say how sure you are.",
        },
      },
      { say: "A missed trigger, a car passing, a dog: write it next to that trial and carry on. Decide what to do with it later, by your rule from lesson 8." },
      {
        say: "Before you leave, photograph the setup and the tape across the gap. Copy the raw numbers to a second place. You cannot go back for them.",
        board: {
          title: "Before you pack up",
          lines: [
            "Photo of the setup and the tape",
            "Raw numbers copied to a second place",
            "Temperature read again at the end",
            "One line: anything odd today",
          ],
        },
      },
      { say: "Check as you go. After three trials compute one difference. If it is near your predicted 58 ms you are on track; if not, stop and find out why now." },
      { say: "Then enter the numbers in a spreadsheet exactly as written. Keep that sheet as the raw data and do every calculation on a second sheet." },
      {
        check: {
          ask: "Trial 6 shows a difference of 0.0031 s, twenty times smaller than the rest. Your notebook says a dog barked. What do you do?",
          replies: ["Delete trial 6 from the notebook", "Keep it in the raw data, flag the cause, and leave it out of the mean", "Average it in anyway", "Change it to match the others"],
          right: 1,
          why: "A recorded cause, a bark triggering a phone, justifies leaving it out of the analysis. The raw record keeps it, flagged, so anyone can see the choice and why.",
        },
      },
      {
        explain: {
          ask: "In your own words: why should you write each number in the notebook the moment you read it?",
          look: ["memory", "record", "raw", "trust", "later"],
          model: "Memory rounds numbers, swaps digits and forgets odd events. A number written at once, with its notes, is the raw record that the whole result and anyone checking it rests on.",
        },
      },
      { pause: PAUSE },
      { say: "Go and take your ten trials. Next time we check them, find what limited you and improve it." },
    ],
    recap: [
      "Measure d between the microphones, set the trigger just under the clap, and test before real trials.",
      "Write every number the moment you read it; cross out, never erase; note missed triggers and odd events.",
      "v = 2d / (Δt_A − Δt_B): only the difference matters, and wind mostly cancels because sound goes both ways.",
      "Photograph the setup, copy the raw data to a second place, and keep raw and calculations on separate sheets.",
    ],
    words: [
      { term: "trigger threshold", means: "the signal level that starts or stops a timer" },
      { term: "lab notebook", means: "the dated, permanent record of what was done and read, as it happened" },
      { term: "trial", means: "one complete run of a measurement, repeated to judge the scatter" },
      { term: "raw data", means: "numbers as first recorded, before any correction or calculation" },
      { term: "false trigger", means: "a timer started or stopped by the wrong sound or signal" },
    ],
    homework: {
      deed: "Run ten trials of your speed-of-sound measurement",
      how: "With a friend and two phones running phyphox's Acoustic Stopwatch, set up in your chosen quiet, open place, away from traffic. Measure d (aim for 10 to 20 m) to the microphones, read the air temperature, and run ten trials, writing Δt_A and Δt_B in your notebook at once. Photograph the setup, then enter the numbers in a spreadsheet as your raw sheet.",
      link: "https://phyphox.org/",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: "ep303-15",
    title: "Your project: check it and make it better",
    minutes: 14,
    goals: [
      "Reduce ten trials to a result with its uncertainty",
      "Compare it with the prediction in units of uncertainty",
      "Find the weak link and run an improved round",
    ],
    steps: [
      {
        say: "Today you check your data, compare it with physics, and make the measurement better. This is where most real experiments are won.",
        board: {
          title: "EP 303 · Lesson 15: Check and improve",
          lines: [
            "Each trial's v, then the mean and s",
            "Standard error: s / √N",
            "Compare with 331.3 + 0.606 T",
            "Find the weak link; improve; repeat",
          ],
        },
      },
      { say: "Turn each trial into a speed on your calculation sheet, then take the mean and the standard deviation. Here are a student's numbers to work with." },
      {
        say: "Nine good trials and one flagged for a barking dog. Leave out the flagged one, as your notebook justifies, and say so in the report.",
        board: {
          title: "A student's results (d = 10.00 m, 15 °C)",
          lines: [
            "Nine trials kept, one flagged (dog bark)",
            "Mean v = 341.8 m/s",
            "Standard deviation s = 4.1 m/s",
            "Air temperature 15 °C",
          ],
        },
      },
      {
        solve: {
          title: "The uncertainty of the mean",
          prompt: "Nine kept trials have a standard deviation s = 4.1 m/s. What is the standard error of the mean, s/√N, in m/s?",
          answer: 1.37,
          tolerance: 0.02,
          unit: "m/s",
          hints: [
            "N = 9, so √N = 3.",
            "4.1 / 3.",
          ],
          solution: "Standard error = s/√N = 4.1/√9 = 4.1/3 = 1.37 m/s. So v = 341.8 ± 1.4 m/s for one standard uncertainty from the scatter alone.",
          after: "1.4 m/s, or 0.4%. The scatter is not your weak link any more; the next question is whether you are biased.",
        },
      },
      { say: "Watch the units and the steps. Compute v trial by trial, not from the mean of the times: the formula is not linear, and the shortcut can bias you." },
      { say: "Now compare with physics. At 15 °C the formula gives 331.3 + 0.606 × 15 = 340.4 m/s. Is 341.8 ± 1.4 consistent with that?" },
      {
        say: "Divide the gap by the uncertainty. Under about two, the two agree. Over about three, something systematic is going on, so go and find it.",
        board: {
          title: "Agreement in units of uncertainty",
          lines: [
            "z = |measured − expected| / uncertainty",
            "z < 2: agree",
            "z > 3: look for a systematic error",
            "Here: |341.8 − 340.4| / 1.37",
          ],
        },
      },
      {
        solve: {
          title: "Does it agree?",
          prompt: "Your result is 341.8 m/s with a standard uncertainty of 1.37 m/s. The prediction at 15 °C is 340.4 m/s. What is z = |measured − expected| / uncertainty? Give one decimal place.",
          answer: 1.0,
          tolerance: 0.06,
          hints: [
            "The gap is 341.8 − 340.4 = 1.4 m/s.",
            "1.4 / 1.37.",
          ],
          solution: "Gap = 1.4 m/s. z = 1.4 / 1.37 = 1.0. Under two, so the result agrees with the prediction. If you had used 20 °C by mistake (343.4 m/s), z would be 1.2: still agreement, but measure the temperature anyway.",
          after: "One standard uncertainty away: honest agreement. Now make it better.",
        },
      },
      {
        check: {
          ask: "The trials scatter by 4.1 m/s, larger than your 0.9% timing forecast suggested. What is the best next step?",
          replies: ["Trust the forecast and ignore the scatter", "Look for the cause, such as trigger level, then improve and rerun", "Remove the trials farthest from 340", "Report only the best trial"],
          right: 1,
          why: "When data disagrees with your forecast, the forecast missed something. Check the triggers, the distance and the setup, fix the biggest cause, and take a new round.",
        },
      },
      { say: "A good habit before you hunt: reread your notebook for the day. The cause of a bad trial is often written there already, in your own hand." },
      { say: "Look for patterns in the residuals of v against trial number. A drift may mean the sun warmed the air, or a phone moved. Patterns point at causes." },
      {
        say: "Then improve one thing at a time, so you know what helped. Here are the usual levers for this measurement.",
        board: {
          title: "Levers to pull",
          lines: [
            "Double d to 20 m: timing share halves",
            "Raise the trigger threshold a little",
            "Same clap style, same spot each time",
            "Temperature read before and after",
          ],
        },
      },
      { say: "A second round at 20 m with the same nine trials usually halves the scatter in v. Then combine the rounds with a weighted mean, as in lesson 8." },
      { say: "Write the change and the date in the notebook before the new round. Your report will compare the two rounds, so both must be told the same way." },
      {
        check: {
          ask: "Why change only one thing between your first and second rounds?",
          replies: ["It is faster", "So you know which change caused the improvement", "The method requires it", "To keep the same mean"],
          right: 1,
          why: "Change two things and you cannot tell which helped, or whether one hurt while the other helped more. One lever at a time is how experiments learn.",
        },
      },
      {
        note: {
          prompt: "Write your own result as v = … ± … m/s, its z against the prediction, the weak link you found, and the one change you will make.",
          example: "v = 341.8 ± 1.4 m/s, z = 1.0. Weak link: trigger scatter. Change: d to 20 m.",
        },
      },
      { pause: PAUSE },
      { say: "Run your improved round. Next time: the final result, written up and shown, and how to put this on a résumé." },
    ],
    recap: [
      "Reduce trials to a mean and a standard error s/√N; leave out only flagged trials, and say so.",
      "Compare with the prediction in units of uncertainty: z under about 2 agrees, over about 3 points to a systematic error.",
      "Look for patterns in the residuals: drifts point to causes such as warming air or a moved phone.",
      "Improve one thing at a time, rerun, and combine the rounds with a weighted mean.",
    ],
    words: [
      { term: "z-score", means: "the gap between a result and an expected value, divided by the uncertainty" },
      { term: "consistent", means: "agreeing within the uncertainties, usually within about two of them" },
      { term: "drift", means: "a slow, steady change in readings over time, from a changing condition" },
      { term: "improved round", means: "a second set of trials after one change, to learn what it does" },
    ],
    homework: {
      deed: "Analyze your trials and run one improved round",
      how: "On your calculation sheet, turn each trial into v, take the mean, s and s/√N, and compute z against 331.3 + 0.606T for your measured temperature. Plot v against trial number and look for a drift. Choose one change (a longer d, a better threshold), run nine more trials the same safe way, and analyze them the same way. Save both sheets.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: "ep303-16",
    title: "Your project: the report and what comes next",
    minutes: 14,
    goals: [
      "Write a one-page report with the result, its uncertainty and its limits",
      "Describe the project on a résumé and in an interview",
      "Choose what to learn next in instrumentation",
    ],
    steps: [
      {
        say: "Last lesson. You have a result. Now you make it something another person can read, check and trust, and something you can show.",
        board: {
          title: "EP 303 · Lesson 16: Finish and show",
          lines: [
            "The final result with expanded uncertainty",
            "A one-page report and one good graph",
            "A résumé line and an interview story",
            "What to learn next",
          ],
        },
      },
      { say: "Combine your rounds, build the uncertainty budget as in lesson 12, and give the expanded uncertainty at k = 2. Here is the student's final number." },
      {
        say: "Two rounds combined give 342.3 m/s with a combined standard uncertainty of 1.3 m/s. At k = 2 that is ± 2.6 m/s.",
        board: {
          title: "Final result",
          lines: [
            "v = 342.3 ± 2.6 m/s  (k = 2, about 95%)",
            "Prediction at 15 °C: 340.4 m/s",
            "Weak link: trigger timing",
            "Relative expanded uncertainty: U / v",
          ],
        },
      },
      {
        solve: {
          title: "How good is it?",
          prompt: "The final result is v = 342.3 ± 2.6 m/s (k = 2). What is the relative expanded uncertainty, U/v, as a percent? Give two decimal places.",
          answer: 0.76,
          tolerance: 0.01,
          unit: "%",
          hints: [
            "U/v = 2.6 / 342.3.",
            "0.0076 × 100.",
          ],
          solution: "U/v = 2.6 / 342.3 = 0.0076 = 0.76%. That beats the 1% target set in the plan, even at 95% coverage.",
          after: "Under one percent with two phones and a tape. Your plan set the target, and you met it. Say that in the report.",
        },
      },
      {
        say: "The report fits on one page. Each part answers one question a reader will ask.",
        board: {
          title: "The one-page report",
          lines: [
            "Aim · Method (with a sketch) · Result with ±",
            "Uncertainty budget table",
            "Comparison with the prediction (z)",
            "Limits and what you would do next",
          ],
        },
      },
      { say: "Write the report for a reader who was not there. If a classmate could redo your measurement from the page alone, it is complete." },
      { say: "Show one graph: v for every trial, with error bars, a line at the prediction and a band for your result. One honest graph beats five pretty ones." },
      {
        check: {
          ask: "Which sentence belongs in your report's result section?",
          replies: ["The speed of sound is exactly 342.3 m/s.", "v = 342.3 ± 2.6 m/s (k = 2), consistent with 340.4 m/s at 15 °C.", "My experiment proved the textbook right.", "Sound is fast."],
          right: 1,
          why: "A result gives value, uncertainty, units and coverage, and compares honestly. \"Exactly\" and \"proved\" claim more than any measurement can.",
        },
      },
      { say: "Now show it to the world. On a résumé, a project line names the skill, the tool and the result, with a number. Employers read numbers." },
      {
        code: {
          title: "Your project on a résumé",
          kind: "write",
          prompt: "Write a résumé entry for the project: a title line, then two bullet lines starting with \"- \" that name what you did, the tools, and the result with its uncertainty. 25 to 60 words.",
          starter: "Speed of sound project\n- Measured the speed of sound.",
          tests: [
            { name: "25 to 60 words", words: [25, 60] },
            { name: "Two or more bullet lines", count: "^- ", flags: "m", min: 2 },
            { name: "Gives the result with ±", uses: "\\d\\s*±\\s*\\d" },
            { name: "Names a tool or method", uses: "phone|phyphox|spreadsheet|uncertainty budget|python", flags: "i" },
            { name: "Says how good it was (%)", uses: "\\d\\s*%" },
          ],
          hints: [
            "Start each bullet with a strong verb: Designed, Measured, Analyzed, Reduced.",
            "For example: \"- Measured 342.3 ± 2.6 m/s (0.8%, k = 2), agreeing with theory within its stated uncertainty.\"",
          ],
          solution: "Speed of Sound Measurement, independent project\n- Designed a two-phone acoustic timing method in phyphox that cancels reaction time and wind.\n- Measured 342.3 ± 2.6 m/s (0.8%, k = 2) over 18 trials, built a GUM uncertainty budget and found trigger timing as the weak link.",
          review: "Look for strong verbs, a real tool, the result with ± and a percent, and a skill an employer would recognize: method design, uncertainty analysis.",
          after: "That is a line an interviewer will ask about. Have the story ready: the plan, the weak link, the fix.",
        },
      },
      { say: "In an interview, tell it in four beats: the goal, what went wrong, what you changed, and the result. The fix is the part they remember." },
      {
        say: "What next? Instrumentation runs on a few tools. Learn them in this order and you can join almost any lab.",
        board: {
          title: "What to learn next",
          lines: [
            "Python for data: NumPy, SciPy, Matplotlib",
            "A microcontroller: Arduino or Raspberry Pi Pico",
            "Instrument control: PyVISA or LabVIEW",
            "Uncertainty: NIST Technical Note 1297, the GUM",
          ],
        },
      },
      { say: "Free courses and guides exist for every one of these, and NIST's guide to uncertainty is free to read online. Pick one and give it an hour a week." },
      { say: "Your best next project builds on this one: a microcontroller with two microphones, timing sound itself. Then you have built an instrument." },
      {
        check: {
          ask: "In an interview, which part of your project story matters most to a hiring manager?",
          replies: ["How long the tape measure was", "The problem you found and how you fixed it", "The brand of your phone", "That nothing went wrong"],
          right: 1,
          why: "Every real measurement has a weak link. Showing that you found yours, fixed it and measured the gain is exactly what an instrumentation job asks of you every week.",
        },
      },
      {
        explain: {
          ask: "In your own words: what makes your final result trustworthy to someone who was not there?",
          look: ["uncertainty", "budget", "raw", "method", "prediction"],
          model: "It gives a value with an uncertainty at a stated k, from a budget anyone can check, with raw data kept and a method that cancels reaction time. It also agrees with an independent prediction.",
        },
      },
      { pause: PAUSE },
      { say: "That is the class. You can choose a sensor, beat the noise, keep cold things cold and report the truth with its error bar. Go measure something small." },
    ],
    recap: [
      "Finish with value ± expanded uncertainty, k stated, units, and an honest comparison with prediction.",
      "A one-page report: aim, method, result, budget, comparison, limits and next steps, with one honest graph.",
      "A résumé line names the skill, the tool and the result with a number; an interview story ends on the fix.",
      "Next: Python for data, a microcontroller, instrument control and the GUM, then build an instrument of your own.",
    ],
    words: [
      { term: "technical report", means: "a short document giving a measurement's aim, method, result and limits" },
      { term: "error bar", means: "a line on a graph showing a value's uncertainty" },
      { term: "relative uncertainty", means: "an uncertainty divided by the value, often given as a percent" },
      { term: "microcontroller", means: "a small programmable computer on one chip, such as an Arduino's" },
      { term: "instrument control", means: "software that sets up and reads lab instruments, such as PyVISA or LabVIEW" },
    ],
    homework: {
      deed: "Finish your one-page report and add the project to your résumé",
      how: "Write the one-page report: aim, method with a sketch, final result with U at k = 2, the budget table, z against the prediction, limits and next steps, and one graph of v by trial with error bars. Export it as a PDF. Add the project's two bullet lines to your résumé, and tell the story in four beats to a friend or record it on your phone.",
    },
  },
];

export const EXAM = [
  {
    ask: "A sensor gives 10 mV per kelvin and its output noise is 0.05 mV rms. What is the smallest temperature change it can detect (signal equals noise)?",
    replies: ["0.005 K", "0.5 K", "2 K", "0.05 K"],
    right: 0,
    why: "Smallest detectable input = noise ÷ sensitivity = 0.05 mV ÷ 10 mV/K = 0.005 K. Dividing the other way, 10 ÷ 0.05, gives a meaningless 200.",
  },
  {
    ask: "You average 100 independent readings of a steady voltage, each with random noise of 8 μV rms. About how large is the noise on the average?",
    replies: ["8 μV", "80 μV", "0.8 μV", "0.08 μV"],
    right: 2,
    why: "Random noise falls as 1/√N: 8 μV ÷ √100 = 0.8 μV. If the noise were an offset in your meter's calibration, averaging would not help at all.",
  },
  {
    ask: "A 10 kΩ resistor is cooled from 300 K to 75 K, with the same bandwidth and resistance. By what factor does its Johnson noise voltage change?",
    replies: ["It falls to one half", "It falls to one quarter", "It falls to one sixteenth", "It stays the same"],
    right: 0,
    why: "Noise voltage goes as √T, and √(75/300) = √(1/4) = 1/2. Power falls to one quarter, but the voltage only to one half.",
  },
  {
    ask: "A non-inverting amplifier uses R_in = 2 kΩ and R_f = 18 kΩ. What is its voltage gain?",
    replies: ["−9", "10", "9", "20"],
    right: 1,
    why: "Non-inverting gain = 1 + R_f/R_in = 1 + 9 = 10. The −9 would be an inverting stage, and 9 forgets the 1.",
  },
  {
    ask: "An RC low-pass has R = 1.6 kΩ and C = 0.10 μF. About what is its cutoff frequency?",
    replies: ["10 Hz", "100 Hz", "995 Hz", "6.3 kHz"],
    right: 2,
    why: "f_c = 1/(2πRC) = 1/(2π × 1,600 × 1.0e-7) = 995 Hz. A 6.3 kHz answer is 1/RC with the 2π missing.",
  },
  {
    ask: "A lock-in amplifier is locked to a 1.35 kHz chopper. Why does it ignore the 60 Hz hum and 120 Hz flicker in the same photodiode signal?",
    replies: ["It blocks all frequencies below 1 kHz", "Multiplying by the reference makes only 1.35 kHz steady", "It amplifies the hum less than the signal", "It subtracts a reading of the room light"],
    right: 1,
    why: "Multiplying by the reference turns only components at the reference frequency into a steady voltage. Hum at 60 or 120 Hz becomes a fast oscillation, which the output low-pass averages away.",
  },
  {
    ask: "A vacuum chamber is at 1 × 10⁻² Pa. Using λ ≈ (6.8 × 10⁻³ Pa·m)/P, what is the mean free path of air molecules?",
    replies: ["6.8 nm", "68 mm", "6.8 m", "0.68 m"],
    right: 3,
    why: "λ = 6.8e-3 / 1e-2 = 0.68 m. Pressure and mean free path are inversely proportional: a hundred times less pressure than 1 Pa (λ = 6.8 mm) makes λ a hundred times longer.",
  },
  {
    ask: "A pumped chamber is closed off from its pump. Its pressure rises quickly at first, then more and more slowly, staying far below room pressure. What is the most likely cause?",
    replies: ["A steady leak to the room", "The turbo pump spinning backward", "Too little gain in the gauge", "Gas leaving the walls (outgassing)"],
    right: 3,
    why: "A real leak would keep the pressure climbing at a steady rate. Outgassing from walls, water and fingerprints begins quickly and fades, so the rise slows. Baking the chamber drives that gas out.",
  },
  {
    ask: "A 600 Hz tone is sampled at 1,000 samples per second. What does the sampled data show, and what prevents it?",
    replies: ["600 Hz, with no problem", "400 Hz; an anti-alias filter stops it", "1,600 Hz; a shielded cable stops it", "300 Hz; a finer ADC stops it"],
    right: 1,
    why: "The Nyquist limit is 500 Hz, so 600 Hz folds to |1000 − 600| = 400 Hz. A low-pass anti-alias filter before the ADC removes frequencies above the limit before they can fold.",
  },
  {
    ask: "A measurement of a speed gives 31.2 ± 0.2 m/s, but a ruler used in the experiment was found to read 1% long. What does that do to your uncertainty?",
    replies: ["Nothing: averaging removes it", "It is random, so it adds scatter", "It is systematic: correct for it", "It shrinks the standard error"],
    right: 2,
    why: "A ruler that reads long shifts every reading the same way; 1% of 31.2 is 0.3 m/s, more than the ±0.2. Repeats will not reveal it. Correct the result for the known offset, and include the calibration's own uncertainty.",
  },
  // ── units 2–4
  {
    ask: "A photodiode amplifier's 1 MΩ feedback resistor adds 4 pA of current noise and the light's shot noise is 2 pA. What should you improve first?",
    replies: ["The scope's display", "The light's shot noise", "The length of the cable to the scope", "The feedback resistor, by making it larger"],
    right: 3,
    why: "Fix the biggest term in the budget first. A resistor's current noise falls as 1/√R, so a larger feedback resistor lowers it. Shot noise belongs to the light itself and cannot be removed.",
  },
  {
    ask: "A lock-in has a first-order filter with a time constant of 0.5 s. After you change the experiment, about how long should you wait before reading?",
    replies: ["About 2.5 seconds", "No time: it reads at once", "About 0.1 seconds", "About 25 seconds"],
    right: 0,
    why: "A first-order filter settles to about 99% in five time constants: 5 × 0.5 s = 2.5 s. Reading before that is one of the most common lab mistakes.",
  },
  {
    ask: "You close the valve to the pump and the chamber's pressure climbs in a straight line that never curves over. What is the likely cause?",
    replies: ["Outgassing from the walls", "A pump that is too fast", "A real leak from outside", "A cold trap that is too cold"],
    right: 2,
    why: "A leak admits gas at a steady rate, so the rise is straight. Outgassing slows as the walls empty, so its rise curves over. Spray helium from the top down to find the leak.",
  },
  {
    ask: "A straight-line fit to 12 points gives χ² = 10.5. What is the reduced chi-squared, and what does it suggest?",
    replies: ["0.88, the error bars are far too big", "1.05, a good fit", "10.5, a bad model", "5.25, the error bars are too small"],
    right: 1,
    why: "Degrees of freedom = 12 − 2 = 10, so χ²_ν = 10.5/10 = 1.05. Near one means the scatter about the line matches the error bars: a good fit, worth a look at the residuals all the same.",
  },
  {
    ask: "A client asks whether your instrument's readings are traceable. What does traceable mean?",
    replies: ["A documented chain of calibrations back to national standards", "The instrument has a serial number", "The data can be traced on a graph", "The maker is well known"],
    right: 0,
    why: "Traceability is an unbroken, documented chain of calibrations, each with a stated uncertainty, back to national standards, such as NIST's in the U.S. Accredited labs work to ISO/IEC 17025.",
  },
  {
    ask: "Laser goggles are labeled OD 6 at 1064 nm and OD 2 at 532 nm. You will work with a 1 W, 532 nm laser. What should you do?",
    replies: ["Wear them: OD 6 is plenty", "Wear two pairs", "Skip goggles and keep the beam low", "Get goggles with enough OD at 532 nm"],
    right: 3,
    why: "Eyewear is rated wavelength by wavelength. Cutting 1 W to under 1 mW needs at least OD 3 at 532 nm, and this pair gives only OD 2 there. Use the pair rated for your laser's own wavelength.",
  },
  {
    ask: "Your data acquisition trace shows a clean 60 Hz sine riding on a quiet sensor, with two instruments plugged into different outlets. What is the likely fix?",
    replies: ["More bits in the ADC", "Break the ground loop: shield grounded at one end, differential input", "A faster sample rate", "A longer cable"],
    right: 1,
    why: "A clean mains-frequency line is the mark of a ground loop or pickup. Ground each shield at one end only and read the signal differentially, so the hum common to both wires cancels.",
  },
  {
    ask: "A certificate gives an expanded uncertainty U = 0.08 V at k = 2, and a display reads in steps of 0.1 V. What standard uncertainties enter your budget?",
    replies: ["0.08 V and 0.1 V", "0.16 V and 0.05 V", "0.04 V and 0.029 V", "0.08 V and 0.029 V"],
    right: 2,
    why: "Divide the certificate's U by its k: 0.08/2 = 0.04 V. A resolution step d gives d/√12: 0.1/3.46 = 0.029 V. Then combine them in quadrature with the other terms.",
  },
  {
    ask: "In the two-phone speed-of-sound method, why does your reaction time not affect the result?",
    replies: ["The claps themselves start and stop both clocks", "The phones subtract a typical reaction time", "Reaction time averages to zero over ten trials", "It does affect it, by about 1%"],
    right: 0,
    why: "No button is pressed. Each clap triggers both microphones, and v = 2d/(Δt_A − Δt_B) uses only the travel time between the phones. Wind also cancels, since sound travels both ways.",
  },
  {
    ask: "Your result is 341.8 ± 1.4 m/s and theory at the measured temperature gives 340.4 m/s. What is the right conclusion?",
    replies: ["The result disagrees and must be thrown out", "The result proves the theory", "The theory is wrong by 1.4 m/s", "They agree: the gap is about one uncertainty"],
    right: 3,
    why: "The gap is 1.4 m/s, about one standard uncertainty (z ≈ 1). Under about two counts as agreement. No measurement proves a theory; it can only agree or disagree within its uncertainty.",
  },
];
