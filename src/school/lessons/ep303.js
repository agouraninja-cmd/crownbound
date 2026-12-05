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
];
