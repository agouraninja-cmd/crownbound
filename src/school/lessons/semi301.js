// SEMI 301 — Semiconductor Device Design. Professor Maarten Verhoeven, the Clean
// Room (the Foundry). The MOS capacitor; the MOSFET and its I-V curves; scaling,
// short channels and leakage; FinFETs, gate-all-around and device simulation.
// Stations: 0 the demonstration table (three transistor models), 1 the lithography
// bay (not used here), 2 the probe station (Jun-ho: C-V curve, I-V curves, long vs
// short device). Builds on SEMI 201 (Fermi potential, drift and diffusion, p-n
// junctions) and EE 202 (the transistor as a circuit part). Constants used:
// kT/q = 0.0259 V, ni = 1e10 cm^-3, eps0 = 8.854e-14 F/cm, eps_ox = 3.9, eps_Si
// = 11.7. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'semi301-1',
    title: 'The MOS Capacitor: Gate, Oxide and Channel',
    minutes: 14,
    goals: [
      'Describe accumulation, depletion and inversion under a gate',
      'Calculate oxide capacitance and the Fermi potential',
      'Explain what sets the threshold voltage',
    ],
    steps: [
      {
        say: 'Welcome back. The MOSFET is the most manufactured device in history. Before it, a simpler thing: a capacitor with silicon as one plate.',
        board: {
          title: 'SEMI 301 · Lesson 1: The MOS capacitor',
          lines: [
            'Metal – Oxide – Semiconductor: the sandwich',
            'Accumulation, depletion, inversion',
            'Threshold: when the channel appears',
            'The capacitor’s curve on the probe station',
          ],
        },
      },
      { say: 'Stack three layers: a conducting gate, a thin insulating oxide and doped silicon. Voltage on the gate pushes carriers around under the oxide.' },
      {
        say: 'First the oxide. It is a parallel-plate capacitor, so its capacitance per area follows from the oxide’s thickness.',
        board: {
          title: 'Oxide capacitance',
          lines: [
            'Cox = εox / tox   (per unit area)',
            'εox = 3.9 × 8.854 × 10⁻¹⁴ F/cm = 3.45 × 10⁻¹³ F/cm',
            'Example: tox = 5 nm = 5 × 10⁻⁷ cm',
            'Cox = 6.9 × 10⁻⁷ F/cm² = 6.9 fF/µm²',
            '1 µF/cm² = 10 fF/µm²',
          ],
        },
      },
      { say: 'Capacitance is how firmly the gate grips the silicon. A thin oxide grips hard. Halve it and you double the grip, and the field in the oxide.' },
      {
        say: 'Now bias a p-type body, the kind under an NMOS transistor. As the gate voltage rises from negative, the surface goes through three regimes.',
        board: {
          title: 'Three regimes (p-type body)',
          lines: [
            'Below flat band (Vg near 0): accumulation. Holes pile up',
            'Flat band to VT: depletion. Holes pushed away, ions exposed',
            'Vg > VT: inversion. Electrons collect: an n-type channel',
            'The channel is made by the field, not by doping',
            'VT, the threshold voltage, is where inversion begins',
          ],
        },
      },
      { say: 'Flat band is the gate voltage where the silicon’s energy bands lie level at the surface. For now, think of it as about zero volts.' },
      { say: 'Look at inversion. The p-type surface has turned n-type. A thin sheet of electrons now joins the two n regions that will be source and drain.' },
      { say: 'Where do those electrons come from? In a MOSFET, from the source. In a plain capacitor, heat generates them slowly, which matters in a moment.' },
      { say: 'How much gate voltage inverts the surface? When the bands have bent by twice the Fermi potential, the surface is as n-type as the body is p-type.' },
      {
        say: 'Here are the numbers that matter: the Fermi potential, and how deep the depleted region reaches when inversion starts.',
        board: {
          title: 'Fermi potential and depletion width',
          lines: [
            'φF = (kT/q) ln(NA / ni)',
            'Strong inversion at surface potential 2φF',
            'Wd,max = √(2 εSi · 2φF / (q NA)); εSi = 1.04×10⁻¹² F/cm',
            'NA = 10¹⁶ cm⁻³: φF = 0.358 V',
            '2φF = 0.716 V, so Wd,max = 0.30 µm',
          ],
        },
      },
      { say: 'Dope the body ten times heavier, to 10¹⁷, and the depletion layer shrinks to about 0.10 micron. Heavier doping means a thinner depleted region.' },
      {
        say: 'The threshold voltage adds three pieces: flat-band voltage, 2φF to invert the surface, and the oxide voltage that holds up the depletion charge.',
        board: {
          title: 'Threshold voltage',
          lines: [
            'VT = VFB + 2φF + √(2 q εSi NA · 2φF) / Cox',
            'VFB: flat-band voltage, from work functions and oxide charge',
            'Heavier body doping NA: higher VT',
            'Thinner oxide (bigger Cox): lower VT',
            'A small implant under the gate sets VT to the target',
          ],
        },
      },
      {
        check: {
          ask: 'Everything else equal, the gate oxide is made half as thick. What happens to Cox and to the depletion term of VT?',
          replies: [
            'Cox halves and the term doubles',
            'Nothing changes: the oxide is just an insulator',
            'Cox doubles and the depletion term of VT halves',
          ],
          right: 2,
          why: 'Cox = εox / tox, so half the thickness doubles Cox. The depletion term is the depletion charge divided by Cox, so it falls by half.',
        },
      },
      {
        lab: {
          title: 'The C–V curve',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has a MOS capacitor on a p-type wafer and a meter that reads capacitance as the gate voltage sweeps.',
          steps: [
            {
              do: 'Sweep the gate to −2 V',
              see: 'Capacitance sits high and flat at its maximum, Cox. Holes pile at the surface, so the silicon acts as a plain bottom plate, with only the oxide between.',
            },
            {
              do: 'Sweep slowly up through 0 V',
              ask: 'As the gate rises past flat band, near 0 V here, holes are pushed away and a depletion layer grows. What does the capacitance do?',
              replies: [
                'It rises',
                'It falls: the depletion layer adds a second, series capacitor',
                'It stays flat',
              ],
              right: 1,
              why: 'The depleted layer is an insulating layer in series with the oxide. Two capacitors in series give less than either, so the total falls as the layer widens.',
            },
            {
              do: 'Keep sweeping to +2 V at 1 MHz',
              see: 'The capacitance bottoms out and stays low. At 1 MHz the electrons of the inversion layer cannot be generated fast enough to follow the signal.',
            },
            {
              do: 'Repeat at a few hertz',
              ask: 'At a very low frequency, what does the curve do once the gate is above threshold?',
              replies: [
                'It climbs back to Cox: electrons have time to form the channel',
                'It stays low',
                'It falls to zero',
              ],
              right: 0,
              why: 'Given time, heat generates electrons to fill the inversion layer. The channel then acts as the plate right under the oxide, and the capacitance returns to Cox.',
            },
          ],
          record: 'In your own words: what is the silicon surface doing in accumulation, depletion and inversion?',
          after: 'From this one curve, engineers read the oxide thickness, the doping and the flat-band voltage.',
        },
      },
      { say: 'Fabs measure this curve on every lot, on test structures called process monitors, to catch a drift in oxide thickness or doping before it ruins a lot.' },
      {
        solve: {
          title: 'Gate oxide capacitance',
          prompt: 'A gate oxide of SiO₂ (relative permittivity 3.9) is 2 nm thick. Use ε₀ = 8.854 × 10⁻¹⁴ F/cm. Find Cox in fF/µm². (1 µF/cm² = 10 fF/µm²)',
          answer: 17.3,
          tolerance: 0.2,
          unit: 'fF/µm²',
          hints: [
            'εox = 3.9 × 8.854 × 10⁻¹⁴ = 3.45 × 10⁻¹³ F/cm. Convert tox to cm: 2 nm = 2 × 10⁻⁷ cm.',
            'Cox = 3.45 × 10⁻¹³ ÷ (2 × 10⁻⁷) = 1.73 × 10⁻⁶ F/cm², which is 1.73 µF/cm². Convert to fF/µm².',
          ],
          solution: 'εox = 3.9 × 8.854 × 10⁻¹⁴ = 3.45 × 10⁻¹³ F/cm. Cox = εox ÷ tox = 3.45 × 10⁻¹³ ÷ (2 × 10⁻⁷) = 1.73 × 10⁻⁶ F/cm² = 1.73 µF/cm² = 17.3 fF/µm².',
          after: 'Thinner than the 5 nm example, so about 2.5 times the capacitance.',
        },
      },
      { say: 'One more check on that oxide. A volt across 2 nm is 5 million V/cm. SiO₂ breaks down near 10 million, so supply voltages must stay low.' },
      {
        solve: {
          title: 'Fermi potential',
          prompt: 'A p-type body has NA = 10¹⁷ cm⁻³ and ni = 10¹⁰ cm⁻³. With kT/q = 0.0259 V, find φF in volts. (ln 10 = 2.3026)',
          answer: 0.417,
          tolerance: 0.005,
          unit: 'V',
          hints: [
            'φF = (kT/q) ln(NA / ni). First find NA / ni.',
            'NA / ni = 10⁷, so ln(10⁷) = 7 × 2.3026 = 16.12. Multiply by 0.0259.',
          ],
          solution: 'NA / ni = 10¹⁷ ÷ 10¹⁰ = 10⁷. ln(10⁷) = 16.12. φF = 0.0259 × 16.12 = 0.417 V. Strong inversion needs the bands bent by 2φF = 0.835 V.',
          after: 'So inversion needs the surface bent by about 0.84 V. That is a large part of VT.',
        },
      },
      {
        check: {
          ask: 'An NMOS body is doped more heavily. What happens to its threshold voltage, everything else equal?',
          replies: [
            'It rises: more depletion charge must be uncovered',
            'It falls: more carriers make a channel easier',
            'It does not change',
          ],
          right: 0,
          why: 'Heavier NA raises φF and the depletion charge the gate must support. Both terms add to VT. That is how process engineers tune it with an implant.',
        },
      },
      {
        explain: {
          ask: 'In your own words: explain how a positive gate voltage creates a channel in p-type silicon.',
          look: ['holes', 'depletion', 'electrons', 'inversion', 'threshold'],
          model: 'A small positive voltage pushes holes away from the surface and exposes fixed negative ions: depletion. Above the threshold, the field is strong enough to draw electrons to the surface. The surface turns n-type, forming a channel between source and drain.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson, we add the source and drain to this capacitor and watch current flow. That is the MOSFET.' },
    ],
    recap: [
      'The oxide is a capacitor: Cox = εox / tox, per unit area. Thinner oxide means more control.',
      'A p-type surface goes from accumulation to depletion to inversion as the gate voltage rises. Inversion makes the channel.',
      'Inversion starts when the bands bend by 2φF, with φF = (kT/q) ln(NA/ni).',
      'VT adds the flat-band voltage, 2φF and the depletion charge over Cox. Doping and oxide thickness set it.',
    ],
    words: [
      { term: 'MOS capacitor', means: 'a metal (gate), oxide and semiconductor sandwich that acts as a capacitor' },
      { term: 'inversion', means: 'the gate pulling minority carriers to the surface and forming a channel' },
      { term: 'depletion', means: 'the surface layer emptied of mobile carriers, leaving fixed ions' },
      { term: 'Fermi potential', means: 'φF: how far the Fermi level sits from the middle of the gap, set by doping' },
      { term: 'threshold voltage', means: 'VT: the gate voltage at which the channel forms' },
      { term: 'flat-band voltage', means: 'VFB: the gate voltage at which the bands lie flat at the surface' },
      { term: 'oxide capacitance', means: 'Cox: the oxide’s capacitance per unit area, εox / tox' },
    ],
    homework: {
      deed: 'Sketch the C–V curve for p-type and n-type MOS capacitors',
      how: 'On paper, sketch the high-frequency C–V curve for a p-type body: gate voltage on the x-axis, capacitance on the y-axis. Label Cox, the minimum capacitance, accumulation, depletion and inversion. Then sketch the curve for an n-type body and say which way it is mirrored. Finally, compute Cox in fF/µm² for oxide thicknesses of 1, 2 and 5 nm.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'semi301-2',
    title: 'The MOSFET: Threshold, Current and I-V Curves',
    minutes: 14,
    goals: [
      'Say what triode and saturation are and when each applies',
      'Calculate drain current and on-resistance from the square-law equations',
      'Read a threshold voltage and a transconductance from transistor curves',
    ],
    steps: [
      {
        say: 'Add two n-type regions at the ends of the channel and you have a transistor. Today: how much current it carries, and how to read its curves.',
        board: {
          title: 'SEMI 301 · Lesson 2: The MOSFET',
          lines: [
            'Four terminals: gate, source, drain, body',
            'Triode and saturation: two ways to conduct',
            'The curves, and the numbers in them',
            'Extracting VT from data',
          ],
        },
      },
      { say: 'The source supplies carriers, the drain collects them, and the gate decides whether any flow. The gate draws almost no current because of the oxide.' },
      {
        say: 'Here is an NMOS transistor. Its geometry matters: a wide, short channel carries more current.',
        board: {
          title: 'The NMOS transistor',
          lines: [
            'n⁺ source and drain in a p-type body',
            'Channel length L (source to drain), width W',
            'Vgs < VT: off. Vgs > VT: a channel forms',
            'Current flows when Vds > 0',
            'PMOS: the mirror image, holes carry the current',
          ],
        },
      },
      { say: 'Start with the gate above threshold and a small Vds. The channel acts like a resistor. Raise Vgs and the channel gets richer, so the resistance falls.' },
      {
        say: 'This is the triode region. The drain current has a clean formula, and for small Vds it reduces to Ohm’s law.',
        board: {
          title: 'Triode (linear) region, Vds < Vgs − VT',
          lines: [
            'ID = µn Cox (W/L) [ (Vgs − VT) Vds − Vds²/2 ]',
            'Small Vds: ID ≈ µn Cox (W/L)(Vgs − VT) Vds',
            'So Ron = 1 / [ µn Cox (W/L)(Vgs − VT) ]',
            'Wider W or shorter L: more current',
            'Vov = Vgs − VT is the overdrive voltage',
          ],
        },
      },
      { say: 'Now raise Vds. The drain end of the channel has less voltage across the oxide, so it thins. At Vds = Vgs − VT the channel pinches off at the drain.' },
      { say: 'Pinch-off does not stop the current. Carriers shoot across the pinched region in the strong field and the drain collects them. Current levels off.' },
      {
        say: 'In saturation, the drain current depends on the gate and almost not at all on the drain. That makes it a good amplifier.',
        board: {
          title: 'Saturation, Vds ≥ Vgs − VT',
          lines: [
            'ID = ½ µn Cox (W/L) (Vgs − VT)²',
            'Transconductance gm = ∂ID/∂Vgs = µn Cox (W/L) Vov',
            'Equivalently gm = 2 ID / Vov',
            'Real devices: ID creeps up with Vds (channel-length modulation)',
            'This square law holds for long channels only',
          ],
        },
      },
      {
        check: {
          ask: 'An NMOS has VT = 0.5 V. It has Vgs = 0.9 V and Vds = 0.2 V. Which region is it in?',
          replies: ['Saturation', 'Cutoff', 'Triode'],
          right: 2,
          why: 'Vov = 0.9 − 0.5 = 0.4 V. Vds = 0.2 V is below Vov, so the channel is not pinched off: triode. In saturation, Vds would be at least 0.4 V.',
        },
      },
      {
        say: 'A worked example fixes the numbers. Keep it in mind for the solves ahead.',
        board: {
          title: 'Worked example',
          lines: [
            'µn Cox = 200 µA/V², W/L = 10, VT = 0.5 V',
            'Vgs = 1.0 V gives overdrive Vov = 0.5 V',
            'ID(sat) = ½ × 200 µ × 10 × 0.5² = 250 µA',
            'gm = 2 ID / Vov = 2 × 250 µA / 0.5 V = 1.0 mS',
            'Doubling W/L doubles ID and gm',
          ],
        },
      },
      {
        lab: {
          title: 'Curves on the tracer',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has an NMOS transistor on the curve tracer and will sweep it two ways.',
          steps: [
            {
              do: 'Sweep Vds at Vgs = 0.8 V',
              see: 'Current climbs steeply from zero, then bends over and flattens near 0.3 V. The flat part is saturation: pinch-off at Vds = Vgs − VT = 0.3 V.',
            },
            {
              do: 'Repeat for Vgs = 1.0 V and 1.2 V',
              see: 'A family of curves: each higher Vgs gives a higher plateau, and the knee moves right, to 0.5 V and then 0.7 V. The plateaus rise as the square of the overdrive.',
            },
            {
              do: 'Take the transfer curve in saturation',
              ask: 'ID reads 40 µA at Vgs = 0.7 V, 160 µA at 0.9 V and 360 µA at 1.1 V. Plotting √ID against Vgs gives a straight line. What is VT?',
              replies: ['0.7 V', '0.3 V', '0.5 V'],
              right: 2,
              why: '√ID is 6.3, 12.6 and 19.0 (×10⁻³ √A): equal steps of 6.3 per 0.2 V. Extended back to zero it reaches Vgs = 0.5 V. That intercept is VT.',
            },
            {
              do: 'Read the slope of the curve',
              ask: 'ID rises from 160 µA at Vgs = 0.9 V to 360 µA at 1.1 V. About what is the transconductance gm?',
              replies: ['1.0 mS', '0.2 mS', '1.8 mS'],
              right: 0,
              why: 'gm = ΔID ÷ ΔVgs = 200 µA ÷ 0.2 V = 1.0 mS. It matches gm = 2 ID ÷ Vov = 2 × 250 µA ÷ 0.5 V at Vgs = 1.0 V.',
            },
            {
              do: 'Extend the pattern',
              ask: 'Following the same square law, what current flows at Vgs = 1.3 V?',
              replies: ['520 µA', '640 µA', '800 µA'],
              right: 1,
              why: 'The data fit ID = 1 mA/V² × (Vgs − 0.5)². At 1.3 V: 1 × (0.8)² = 0.64 mA = 640 µA.',
            },
          ],
          record: 'In your own words: how do you get a threshold voltage out of a set of measured currents?',
          after: 'That square-root trick is how engineers pull VT from real data every day.',
        },
      },
      { say: 'It works in saturation, away from the leaky region just above threshold, where the square law fails. Always check that the points sit on the line.' },
      {
        solve: {
          title: 'Saturation current',
          prompt: 'NMOS: µnCox = 200 µA/V², W/L = 10, VT = 0.5 V. It has Vgs = 1.2 V and Vds = 1.2 V (saturated). Find ID in µA.',
          answer: 490,
          tolerance: 5,
          unit: 'µA',
          hints: [
            'Overdrive Vov = Vgs − VT = 1.2 − 0.5. Square it.',
            'ID = ½ × 200 µA/V² × 10 × (0.7)² = 100 µA/V² × 10 × 0.49.',
          ],
          solution: 'Vov = 1.2 − 0.5 = 0.7 V. ID = ½ µnCox (W/L) Vov² = 0.5 × 200 × 10 × 0.49 = 490 µA.',
          after: 'About half a milliamp. The same device gave 250 µA with a 0.5 V overdrive.',
        },
      },
      {
        solve: {
          title: 'On-resistance',
          prompt: 'The same device (µnCox = 200 µA/V², W/L = 10, VT = 0.5 V) has Vgs = 1.5 V and a very small Vds. Find its on-resistance Ron in ohms.',
          answer: 500,
          tolerance: 5,
          unit: 'ohms',
          hints: [
            'For small Vds, Ron = 1 ÷ [µnCox (W/L) (Vgs − VT)].',
            'µnCox (W/L) = 200 µ × 10 = 2 mA/V². Vov = 1.0 V. Now take the reciprocal.',
          ],
          solution: 'µnCox (W/L) = 200 × 10⁻⁶ × 10 = 2 × 10⁻³ A/V². Vov = 1.5 − 0.5 = 1.0 V. Ron = 1 ÷ (2 × 10⁻³ × 1.0) = 500 ohms.',
          after: 'A switch of 500 ohms. Raise the gate voltage, or widen the device, and it falls.',
        },
      },
      { say: 'The PMOS is the same with signs flipped: holes carry the current, VT is negative and a low gate turns it on. Holes are slower, so it needs more width.' },
      { say: 'Real transistors are not perfectly flat in saturation. The drain steals a little channel length, so current creeps up: channel-length modulation.' },
      {
        check: {
          ask: 'In saturation, the gate overdrive doubles, say from 0.25 V to 0.5 V. By the square law, what happens to ID?',
          replies: ['It doubles', 'It quadruples', 'It stays the same'],
          right: 1,
          why: 'ID is proportional to Vov squared. Doubling Vov multiplies ID by four. That quadratic payoff is why a bit more gate voltage buys so much current.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a MOSFET’s current stop rising at pinch-off even though Vds keeps growing?',
          look: ['pinch-off', 'channel', 'saturation', 'overdrive', 'gate'],
          model: 'At pinch-off the channel at the drain end vanishes, so extra drain voltage falls across the pinched region instead of pushing more current through the channel. The gate sets how many carriers flow, so the current levels off.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now read a transistor’s curves and pull its numbers out. Next, what happens when you shrink it, and why the square law stops being true.' },
    ],
    recap: [
      'Triode (Vds < Vov): the channel acts like a resistor, ID = µnCox(W/L)[Vov·Vds − Vds²/2], Ron = 1/[µnCox(W/L)Vov].',
      'Saturation (Vds ≥ Vov): the channel pinches off at the drain and ID = ½µnCox(W/L)Vov², nearly independent of Vds.',
      'Transconductance gm = 2ID/Vov measures how strongly the gate controls the current.',
      'Plot √ID against Vgs in saturation, and the intercept on the voltage axis is VT.',
    ],
    words: [
      { term: 'triode region', means: 'operation below pinch-off, where the channel behaves like a variable resistor' },
      { term: 'saturation', means: 'operation past pinch-off, where drain current barely depends on Vds' },
      { term: 'overdrive voltage', means: 'Vov = Vgs − VT: how far the gate is above threshold' },
      { term: 'pinch-off', means: 'the channel vanishing at the drain end when Vds reaches Vov' },
      { term: 'transconductance', means: 'gm = ∂ID/∂Vgs: the change in drain current per change in gate voltage' },
      { term: 'channel-length modulation', means: 'the slight rise of ID with Vds in saturation' },
    ],
    homework: {
      deed: 'Plot ID–Vds curves for an NMOS transistor in a spreadsheet',
      how: 'In a spreadsheet, take µnCox = 200 µA/V², W/L = 10 and VT = 0.5 V. For Vgs = 0.8, 1.0 and 1.2 V, compute ID for Vds from 0 to 1.2 V in 0.1 V steps. Use the triode formula while Vds < Vgs − VT and the saturation formula after it. Chart the three curves. You should see the knee at 0.3, 0.5 and 0.7 V, and plateaus at 90, 250 and 490 µA.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'semi301-3',
    title: 'Scaling Down: Short Channels and Leakage',
    minutes: 14,
    goals: [
      'State what Dennard scaling promised and why it ended',
      'Compute the off-current change from subthreshold swing, and DIBL from two thresholds',
      'Name the main leakage paths and what the industry did about them',
    ],
    steps: [
      {
        say: 'For fifty years engineers have made the transistor smaller. Today: what shrinking gained, what it broke, and how the industry fought back.',
        board: {
          title: 'SEMI 301 · Lesson 3: Scaling and leakage',
          lines: [
            'Scaling: smaller means faster and cheaper',
            'Short-channel effects: VT roll-off and DIBL',
            'Leakage: three ways a transistor stays on when off',
            'High-k metal gates, and what came next',
          ],
        },
      },
      { say: 'In 1974 Robert Dennard and his IBM colleagues described a recipe: shrink every dimension and voltage by one factor, raise the doping, and win.' },
      {
        say: 'Here is the recipe, with κ the shrink factor. Every line was a win for the chip makers.',
        board: {
          title: 'Dennard scaling',
          lines: [
            'Scale lengths, tox and voltages by 1/κ; doping by κ',
            'Gate delay falls by 1/κ',
            'Transistors per area rise by κ²',
            'Power per transistor falls by 1/κ²',
            'So power per area stays constant',
          ],
        },
      },
      { say: 'That ran for decades. Then, around 2005, it stalled. Voltage could not keep shrinking. The cause is leakage, and to see it we need the off state.' },
      {
        say: 'Below threshold the current is small but not zero. It falls exponentially with gate voltage, at a rate called the subthreshold swing.',
        board: {
          title: 'Subthreshold current',
          lines: [
            'ID ∝ 10^((Vgs − VT) / S)',
            'S: subthreshold swing, mV of gate voltage per decade of ID',
            'Ideal limit at 300 K: S = 60 mV/dec  (kT/q × ln 10)',
            'Real planar devices: about 70 to 100 mV/dec',
            'Ion/Ioff: the on-current over the off-current',
          ],
        },
      },
      { say: 'A decade is a factor of ten. At 80 millivolts per decade, lowering the threshold by 80 millivolts makes the off current ten times larger.' },
      { say: 'Fast transistors want a low threshold, and a low threshold leaks. Multiply that leak by a billion transistors and an idle chip burns real power.' },
      {
        solve: {
          title: 'Leakage from a lower threshold',
          prompt: 'A design team lowers VT by 120 mV for speed. The subthreshold swing is S = 80 mV/decade. By what factor does the off-current rise?',
          answer: 31.6,
          tolerance: 0.5,
          hints: [
            'The off-current changes by 10^(ΔVT / S).',
            'ΔVT / S = 120 ÷ 80 = 1.5 decades. Now compute 10^1.5.',
          ],
          solution: 'ΔVT ÷ S = 120 mV ÷ 80 mV/dec = 1.5 decades. The off current rises by 10^1.5 = 31.6 times.',
          after: 'Thirty-two times the leakage, from 0.12 volt. This is the wall that stopped voltage scaling.',
        },
      },
      { say: 'Now the short channel. When L is small, the source and drain depletion regions reach into the channel and share the gate’s job: charge sharing.' },
      {
        say: 'Shortening L causes several linked problems. The worst is that the drain starts to compete with the gate.',
        board: {
          title: 'Short-channel effects',
          lines: [
            'VT roll-off: VT drops as L gets shorter',
            'DIBL: drain voltage lowers the source barrier',
            'DIBL = (VT at low Vds − VT at high Vds) / ΔVds',
            'Units mV/V: smaller is better; 100 or more is poor',
            'Punch-through: source and drain depletions touch',
          ],
        },
      },
      { say: 'DIBL means the drain reaches across and turns the transistor partly on. The gate loses control. It is why planar devices stalled near 20 nm.' },
      {
        check: {
          ask: 'A transistor has VT = 0.45 V at Vds = 0.05 V and VT = 0.35 V at Vds = 1.05 V. What is its DIBL?',
          replies: ['10 mV/V', '100 mV/V', '1,000 mV/V'],
          right: 1,
          why: 'DIBL = (0.45 − 0.35) ÷ (1.05 − 0.05) = 0.10 V per volt = 100 mV/V. That is a leaky device: the drain moves VT by 100 mV per volt.',
        },
      },
      {
        lab: {
          title: 'Long and short, side by side',
          at: 2,
          intro: 'Back at the probe station. Jun-ho has two transistors on one wafer: a long channel and a very short one, both with the same oxide.',
          steps: [
            {
              do: 'Plot log ID against Vgs for the long device',
              see: 'A clean straight line below threshold, falling a decade for every 70 mV or so, down to a floor near a picoampere. This device turns off well.',
            },
            {
              do: 'Plot the short device on the same axes',
              see: 'The line is shallower and sits higher. At Vgs = 0 it leaks many times more current. The gate has less grip on the channel.',
            },
            {
              do: 'Raise Vds from 0.05 V to 1.0 V on the short device',
              ask: 'The short device’s curve slides left. What does that mean?',
              replies: [
                'The oxide became thinner',
                'The drain is lowering the barrier, so VT fell: that is DIBL',
                'The device became longer',
              ],
              right: 1,
              why: 'A curve sliding left means a lower threshold at the higher drain voltage. That is DIBL, the drain helping to turn the transistor on.',
            },
            {
              do: 'Read the on-off ratio',
              ask: 'The short device has ID = 600 µA at Vgs = 1 V and 6 nA at Vgs = 0. What is Ion/Ioff?',
              replies: ['10³', '10⁷', '10⁵ (100,000)'],
              right: 2,
              why: '600 µA ÷ 6 nA = 600 × 10⁻⁶ ÷ 6 × 10⁻⁹ = 10⁵. High-performance logic usually wants a ratio near this or better.',
            },
          ],
          record: 'In your own words: which two effects make a short transistor harder to turn off?',
          after: 'Leakier and less controllable: that is what a shrinking planar transistor does.',
        },
      },
      {
        say: 'Off-state leakage has three main paths. The first is the one you just plotted. The other two come from thin oxides and heavy doping.',
        board: {
          title: 'Where the leakage goes',
          lines: [
            'Subthreshold: source to drain with the gate off',
            'Gate leakage: electrons tunnel through a thin oxide',
            'Junction leakage: reverse-biased junctions, tunneling',
            'Below about 2 nm of SiO₂, gate tunneling grows exponentially',
            'Hot carriers can also damage the oxide over the years',
          ],
        },
      },
      { say: 'So the industry changed materials. Around 2007, high-k metal gates arrived: hafnium oxide, with a k near 20, in place of SiO₂ at 3.9.' },
      { say: 'A thicker high-k layer gives the capacitance of a very thin SiO₂ one, with less tunneling. Engineers quote its equivalent oxide thickness.' },
      {
        solve: {
          title: 'Equivalent oxide thickness',
          prompt: 'A gate dielectric is 3.0 nm of hafnium oxide with a relative permittivity k = 20. SiO₂ has k = 3.9. What is its equivalent oxide thickness, in nm?',
          answer: 0.585,
          tolerance: 0.02,
          unit: 'nm',
          hints: [
            'EOT is the thickness of SiO₂ that gives the same capacitance: EOT = t × (3.9 ÷ k).',
            'EOT = 3.0 × 3.9 ÷ 20. Work out 3.0 × 3.9 first.',
          ],
          solution: 'EOT = t × 3.9 ÷ k = 3.0 × 3.9 ÷ 20 = 11.7 ÷ 20 = 0.585 nm.',
          after: 'A film 3 nm thick that acts as 0.6 nm of oxide. That is how gate leakage was tamed.',
        },
      },
      { say: 'Other fixes came too: strained silicon for more mobility, halo implants to stiffen the channel ends. The biggest fix was a new shape.' },
      {
        check: {
          ask: 'Gate leakage grew sharply as the oxide thinned below about 2 nm. What was the main fix?',
          replies: [
            'Raise the supply voltage',
            'Go back to thicker SiO₂ and accept slower chips',
            'Replace SiO₂ with a high-k dielectric such as hafnium oxide',
            'Cool every chip with liquid nitrogen',
          ],
          right: 2,
          why: 'A high-k film keeps the gate capacitance with a physically thicker layer, which cuts tunneling sharply. It went into production around 2007.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why did lowering the threshold voltage to make transistors faster make chips leak more?',
          look: ['threshold', 'subthreshold', 'off', 'exponential', 'decade'],
          model: 'Below threshold the current falls only about a decade per 70 to 100 mV. Lowering VT by 100 mV moves the whole curve, so the off current at zero gate voltage rises roughly ten to thirty times. Fast transistors need low VT, so they leak more.',
        },
      },
      { pause: PAUSE },
      { say: 'Materials bought a decade. But the real answer was geometry: wrap the gate around the channel. That is next time.' },
    ],
    recap: [
      'Dennard scaling shrank lengths and voltages together and kept power per area flat. It stalled when voltage could not fall further.',
      'Below threshold, ID falls by a decade per S mV. Lowering VT by ΔV raises the off current by 10^(ΔV/S).',
      'Short channels bring VT roll-off and DIBL, as the drain competes with the gate.',
      'High-k metal gates (around 2007), with EOT = t × 3.9/k, cut gate leakage.',
    ],
    words: [
      { term: 'Dennard scaling', means: 'shrinking a transistor’s sizes and voltages together to keep power density constant' },
      { term: 'subthreshold swing', means: 'S: the gate voltage needed to change the off current tenfold; 60 mV/dec at best' },
      { term: 'DIBL', means: 'drain-induced barrier lowering: the drain voltage pulling the threshold down' },
      { term: 'short-channel effect', means: 'a change in behavior, such as VT roll-off, as the channel gets short' },
      { term: 'high-k dielectric', means: 'an insulator with a dielectric constant above SiO₂’s, such as hafnium oxide' },
      { term: 'EOT', means: 'equivalent oxide thickness: the SiO₂ thickness giving the same capacitance' },
    ],
    homework: {
      deed: 'Work out how leakage grows when you lower VT, in a spreadsheet',
      how: 'In a spreadsheet, take a threshold of 0.5 V and lower it in 0.1 V steps down to 0.2 V. For subthreshold swings S = 70, 80 and 100 mV/dec compute the off-current multiplier 10^(ΔVT/S) at each step. Chart all three. Then write two sentences on why a design with S = 100 would be worse to run at low VT than one with S = 70.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'semi301-4',
    title: 'FinFETs, Gate-All-Around and Device Simulation',
    minutes: 14,
    goals: [
      'Explain why more gate sides give better control of a short channel',
      'Compare planar, FinFET and gate-all-around devices and count effective width',
      'Describe what a device simulator solves and what engineers do with the result',
    ],
    steps: [
      {
        say: 'To hold a short channel, wrap the gate around it. Today: FinFETs, nanosheets, and the software engineers use to test a transistor before it exists.',
        board: {
          title: 'SEMI 301 · Lesson 4: Fins, sheets, simulation',
          lines: [
            'Why more gate sides help',
            'The FinFET: width in whole fins',
            'Gate-all-around: stacked nanosheets',
            'Device simulation: the physics on a mesh',
          ],
        },
      },
      { say: 'Think of the gate as a hand and the channel as a hose. A planar gate pinches one side. Squeeze a thin hose from three sides and little slips past.' },
      { say: 'That grip is called electrostatic control. Better control means a sharper turn-off, less DIBL, and room to keep shortening the channel.' },
      {
        say: 'The FinFET stands the channel on its edge. A thin vertical fin of silicon rises from the wafer, and the gate drapes over it like a saddle.',
        board: {
          title: 'The FinFET',
          lines: [
            'A thin vertical fin of silicon stands up from the wafer',
            'The gate wraps over the top and down both sides: 3 sides',
            'Fin height Hfin, fin width Wfin, gate length L',
            'Effective width per fin: Weff = 2 Hfin + Wfin',
            'Total width = number of fins × Weff',
          ],
        },
      },
      { say: 'Chenming Hu’s group at Berkeley named the FinFET around 2000. Intel put it into volume production at 22 nm, announced in 2011 and shipping in 2012.' },
      { say: 'Fins have a quirk. You cannot make a transistor one and a half fins wide. Width comes in whole fins, so for more drive you add fins.' },
      {
        solve: {
          title: 'FinFET effective width',
          prompt: 'A transistor has 2 fins. Each fin is 50 nm tall and 6 nm wide. By Weff = 2 Hfin + Wfin per fin, what is its total effective width in nm?',
          answer: 212,
          tolerance: 1,
          unit: 'nm',
          hints: [
            'First find the width of one fin: 2 × Hfin + Wfin = 2 × 50 + 6.',
            'One fin gives 106 nm. The transistor has two fins, so multiply.',
          ],
          solution: 'One fin: 2 × 50 + 6 = 106 nm. Two fins: 2 × 106 = 212 nm.',
          after: 'Two thin fins give more than 200 nm of channel width.',
        },
      },
      {
        say: 'The next step wraps the gate on every side. These are gate-all-around devices, with channels shaped as wires or wide, thin ribbons called nanosheets.',
        board: {
          title: 'Gate-all-around',
          lines: [
            'The gate surrounds the channel on all sides',
            'Channels: nanowires, or nanosheets stacked vertically',
            'Sheet width W and thickness T',
            'Weff per sheet = 2 (W + T)',
            'Sheet width can be tuned continuously, unlike fins',
          ],
        },
      },
      { say: 'Stacked sheets carry more current in the same footprint. Samsung shipped gate-all-around first, at 3 nm in 2022. Others have followed.' },
      {
        check: {
          ask: 'A nanosheet transistor has 3 stacked sheets, each 30 nm wide and 5 nm thick. What is its effective width?',
          replies: ['90 nm', '105 nm', '210 nm'],
          right: 2,
          why: 'Each sheet: 2 × (30 + 5) = 70 nm. Three sheets: 3 × 70 = 210 nm. The gate wraps the top, bottom and both sides of every sheet.',
        },
      },
      {
        lab: {
          title: 'Three transistors in 3D',
          at: 0,
          intro: 'Come to the demonstration table. I have three large models of a transistor, planar, fin and nanosheet, with the gate lifted off.',
          steps: [
            {
              do: 'Look at the planar model',
              see: 'A flat channel under a flat gate. Only its top surface faces the gate. The drain’s field can reach in from below, through the body, and compete with the gate.',
            },
            {
              do: 'Look at the FinFET model',
              ask: 'How many sides of the fin does the gate touch?',
              replies: ['One', 'Four', 'Three: the top and both sides'],
              right: 2,
              why: 'The gate drapes over the top of the fin and down both sides. The bottom sits on the wafer, so three sides are covered.',
            },
            {
              do: 'Look at the nanosheet stack',
              see: 'Thin ribbons float one above another with gate material between and around them. Every sheet has gate on all four sides.',
            },
            {
              do: 'Compare the three',
              ask: 'Which gives the best gate control at the same channel length?',
              replies: [
                'Gate-all-around: the gate reaches every side',
                'Planar, because it is the simplest',
                'They are all equal at the same length',
              ],
              right: 0,
              why: 'The more sides the gate covers, the less the drain can reach the channel around it. Gate-all-around has the most, then the FinFET, then planar.',
            },
          ],
          record: 'In your own words: why does covering more of the channel with gate allow a shorter channel?',
          after: 'Planar, fin, sheet: each generation wrapped the gate a little more.',
        },
      },
      { say: 'Now the software side. A test wafer takes months and a fortune, so engineers first simulate the device. This is TCAD.' },
      { say: 'The device is cut into a fine mesh. On every cell the simulator solves Poisson’s equation for the field, and a continuity equation for each carrier.' },
      {
        say: 'Look closely at the current equations. You have seen them before.',
        board: {
          title: 'What the simulator solves',
          lines: [
            'Poisson: ∇·(ε ∇φ) = −q (p − n + ND − NA)',
            'Electrons: Jn = q n µn E + q Dn ∇n',
            'Holes: Jp = q p µp E − q Dp ∇p',
            'Continuity: change = (in − out) + generation − recombination',
            'Sweep the gate voltage: I-V curves, fields, charge',
          ],
        },
      },
      { say: 'Those currents are exactly drift plus diffusion from Semiconductor Physics, solved on a mesh. You met the core of a device simulator in SEMI 201.' },
      { say: 'Real simulators add quantum effects, tunneling and heat. Then the model is tuned against measured data until simulation and probe station agree.' },
      { say: 'The result is handed on as a compact model, such as the BSIM family, that circuit designers run in SPICE. Device engineers feed circuit engineers.' },
      {
        check: {
          ask: 'A simulation shows a new fin design leaks far too much when off. What is the usual next step?',
          replies: [
            'Ship the design and measure it later',
            'Change the fin width, doping or gate length in the simulation and rerun',
            'Give up on fins entirely',
          ],
          right: 1,
          why: 'The point of simulation is to try changes cheaply. Engineers adjust the geometry or doping on the computer and rerun, long before spending months on a wafer.',
        },
      },
      {
        solve: {
          title: 'Reading a swing from data',
          prompt: 'A FinFET’s drain current is 1 nA at Vgs = 0.20 V and 100 nA at Vgs = 0.33 V, both in the subthreshold region. What is its subthreshold swing, in mV/decade?',
          answer: 65,
          tolerance: 0.5,
          unit: 'mV/decade',
          hints: [
            'How many decades did the current rise? 1 nA to 100 nA is a factor of 100.',
            'Two decades took 0.33 − 0.20 = 0.13 V = 130 mV. Divide by the number of decades.',
          ],
          solution: 'The current rose 100 times: 2 decades. The gate voltage rose 0.33 − 0.20 = 0.13 V = 130 mV. S = 130 ÷ 2 = 65 mV/decade.',
          after: 'Close to the 60 mV/decade ideal. Better gate control is what brought the swing back down.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does wrapping the gate around the channel make a shorter transistor possible?',
          look: ['gate', 'control', 'drain', 'sides', 'leakage'],
          model: 'When the gate touches more sides of the channel, the drain’s field has less room to reach the channel and lower the barrier. Less DIBL and a sharper turn-off mean the channel can be made shorter without leaking too much.',
        },
      },
      { pause: PAUSE },
      { say: 'From a capacitor to a gate wrapped on all sides: that is the story of the transistor. Everything in a chip rests on it. Well done.' },
    ],
    recap: [
      'More gate sides mean better control of the channel, a sharper turn-off and less DIBL.',
      'A FinFET’s gate covers three sides of a fin. Width is in whole fins: Weff = 2Hfin + Wfin each.',
      'Gate-all-around transistors stack nanosheets with gate on every side: Weff = 2(W + T) per sheet.',
      'Device simulators solve Poisson’s equation and the drift-diffusion continuity equations on a mesh, and hand compact models to circuit designers.',
    ],
    words: [
      { term: 'FinFET', means: 'a transistor whose channel is a thin vertical fin wrapped by the gate on three sides' },
      { term: 'gate-all-around', means: 'a transistor whose gate surrounds the channel on all sides' },
      { term: 'nanosheet', means: 'a wide, thin ribbon of silicon used as a channel; several are stacked' },
      { term: 'effective width', means: 'Weff: the total channel width the gate controls' },
      { term: 'TCAD', means: 'technology computer-aided design: simulating devices and processes' },
      { term: 'compact model', means: 'a set of equations, such as BSIM, that lets circuit designers simulate a transistor' },
    ],
    homework: {
      deed: 'Compare fins and nanosheets by effective width',
      how: 'In a spreadsheet, for a FinFET with Hfin = 50 nm and Wfin = 6 nm, compute Weff for 1, 2, 3 and 4 fins (106, 212, 318, 424 nm). For a nanosheet stack with W = 30 nm and T = 5 nm, compute Weff for 1 to 4 sheets (70 to 280 nm). Write three sentences on which gives more width per footprint and what each design makes easy or hard.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'semi301-5',
    title: 'Practice: Threshold Voltage, Start to Finish',
    minutes: 14,
    goals: [
      'Work out a threshold voltage from doping, oxide and gate metal',
      'Pull the oxide thickness out of a measured C–V curve',
      'Catch the unit mistakes that wreck these numbers',
    ],
    steps: [
      {
        say: 'Unit two is practice. You learned the MOS capacitor in lesson one. Today you work its numbers until they are yours, from raw data to a threshold.',
        board: {
          title: 'SEMI 301 · Lesson 5: VT, start to finish',
          lines: [
            'A worked example, all four pieces of VT',
            'You do one: oxide thickness from a C–V curve',
            'The mistakes people really make',
            'Checking your own answer',
          ],
        },
      },
      { say: 'Real devices start with a flat-band voltage you can actually compute. Ignore oxide charge for now, and it is the gap between two work functions.' },
      {
        say: 'The gate metal has a work function. The silicon’s depends on its doping. The difference, in volts, is the flat-band voltage.',
        board: {
          title: 'Flat band from work functions',
          lines: [
            'VFB = φm − φs   (no oxide charge)',
            'p-type silicon: φs = 4.05 + 0.56 + φF   (in volts)',
            '4.05 eV: electron affinity of Si; 0.56 eV: half the gap',
            'Metal gates are picked by work function to set VT',
            'Fixed oxide charge shifts it: ΔVFB = −Qox / Cox',
          ],
        },
      },
      { say: 'Today’s chips use metal gates such as titanium nitride, tuned in work function by thin layers. Engineers choose the metal to land VT.' },
      {
        say: 'Here is a full worked example. Follow each line. Every number comes from one formula you already know.',
        board: {
          title: 'Worked: NA = 10¹⁷ cm⁻³, tox = 2 nm, VFB = −0.50 V',
          lines: [
            '2φF = 2 × 0.0259 × ln(10⁷) = 0.835 V',
            'Cox = 3.45×10⁻¹³ / 2×10⁻⁷ = 1.73×10⁻⁶ F/cm²',
            '√(2qεSi NA 2φF) = 1.66×10⁻⁷ C/cm²; ÷ Cox = 0.096 V',
            'VT = −0.50 + 0.835 + 0.096 = 0.43 V',
          ],
        },
      },
      { say: 'Notice how small the depletion term is at 2 nm. A thin oxide grips so hard that the doping matters less than the gate metal does.' },
      {
        check: {
          ask: 'In that example, the gate metal is changed so VFB moves from −0.50 V to −0.60 V. What is the new VT?',
          replies: ['0.53 V', '0.33 V', '0.43 V'],
          right: 1,
          why: 'VFB adds straight into VT. The other two pieces do not change, so VT falls by the same 0.10 V, from 0.43 V to 0.33 V.',
        },
      },
      { say: 'Now you do one, from the probe station. A C–V curve hands you Cox directly: it is the flat top of the curve in accumulation.' },
      {
        lab: {
          title: 'Oxide thickness from a C–V curve',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has a square test capacitor, 100 µm on a side, and a fresh C–V sweep on the screen.',
          steps: [
            {
              do: 'Read the accumulation plateau',
              see: 'The curve sits flat at 138 pF on the left, in accumulation. That is Cox times the area.',
            },
            {
              do: 'Work out the area',
              ask: 'The capacitor is 100 µm × 100 µm. What is its area in cm²?',
              replies: ['10⁻² cm²', '10⁻⁴ cm²', '10⁻⁸ cm²'],
              right: 1,
              why: '100 µm is 10⁻² cm. Squared, that is 10⁻⁴ cm². Dividing 138 pF by it gives Cox = 1.38 × 10⁻⁶ F/cm².',
            },
            {
              do: 'Compare a second wafer',
              see: 'A capacitor from wafer 2, same size, plateaus at 115 pF. Its curve also sits about 20 mV further left.',
            },
            {
              do: 'Judge wafer 2',
              ask: 'Lower plateau, same area. What does it say about wafer 2’s oxide?',
              replies: [
                'It is thicker: less capacitance per area',
                'It is thinner',
                'Nothing: the plateau depends only on doping',
              ],
              right: 0,
              why: 'Cox = εox / tox. A lower plateau means a larger tox. The left shift hints at extra positive charge in the oxide, which moves VFB down.',
            },
          ],
          record: 'Write the steps from a capacitance in pF to an oxide thickness in nm, with the units at each step.',
          after: 'That is how a fab checks its gate oxide on every lot. Now finish the number yourself.',
        },
      },
      {
        solve: {
          title: 'Oxide thickness from the plateau',
          prompt: 'The capacitor measured 138 pF in accumulation over an area of 10⁻⁴ cm². The oxide is SiO₂ with εox = 3.45 × 10⁻¹³ F/cm. What is tox in nm?',
          answer: 2.5,
          tolerance: 0.03,
          unit: 'nm',
          hints: [
            'First Cox per area: 138 × 10⁻¹² F ÷ 10⁻⁴ cm² = 1.38 × 10⁻⁶ F/cm².',
            'tox = εox ÷ Cox = 3.45 × 10⁻¹³ ÷ 1.38 × 10⁻⁶ cm. Convert cm to nm: 1 cm = 10⁷ nm.',
          ],
          solution: 'Cox = 138 × 10⁻¹² ÷ 10⁻⁴ = 1.38 × 10⁻⁶ F/cm². tox = 3.45 × 10⁻¹³ ÷ 1.38 × 10⁻⁶ = 2.5 × 10⁻⁷ cm = 2.5 nm.',
          after: 'Right. A real C–V tool also corrects for quantum effects, which make the oxide look a few tenths of a nm thicker.',
        },
      },
      { say: 'Now one more on your own, in your head: a 4 nm oxide of the same SiO₂. Its Cox is half of 1.73, so about 0.86 µF/cm². Check it later.' },
      {
        say: 'Now the mistakes. I have graded these numbers for years, and the same few errors show up again and again.',
        board: {
          title: 'The mistakes people really make',
          lines: [
            'nm left as nm: convert to cm (1 nm = 10⁻⁷ cm)',
            'εSi used for the oxide, or εox for the silicon',
            'φF used where the formula needs 2φF',
            'pF not divided by area: Cox is per cm²',
            'Sign of VFB dropped: it is usually negative',
          ],
        },
      },
      { say: 'Here is how to catch them. Check that every answer has a sane size. A gate oxide today is one to a few nm. A VT is a few tenths of a volt.' },
      { say: 'If you get a tox of 25 micrometers or a VT of 40 volts, do not report it. Go back and find the power of ten you lost.' },
      {
        check: {
          ask: 'A student computes VT ≈ 965,000 V for a 2 nm oxide. Which mistake is most likely?',
          replies: [
            'A wrong value of kT/q',
            'Using φF instead of 2φF',
            'Leaving tox in nm when computing Cox',
          ],
          right: 2,
          why: 'Using 2 instead of 2 × 10⁻⁷ makes Cox ten million times too small, so the 0.096 V depletion term becomes 965,000 V. A slip in φF could never do that.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does changing the gate metal shift VT one-for-one, while doubling the doping changes it only a little?',
          look: ['work function', 'flat-band', 'depletion', 'square root', 'Cox'],
          model: 'The gate metal sets the flat-band voltage, which adds directly into VT. Doping enters through φF, a logarithm, and the depletion charge, a square root divided by a large Cox. So doubling the doping moves VT by less than a tenth of a volt.',
        },
      },
      { pause: PAUSE },
      { say: 'Good work. Next time you do the same with transistor curves: real data, real extraction, and the traps in it.' },
    ],
    recap: [
      'VFB = φm − φs, and for p-type silicon φs = 4.05 + 0.56 + φF volts. Oxide charge shifts it by −Qox/Cox.',
      'VT = VFB + 2φF + √(2qεSi NA·2φF)/Cox: work each piece, then add.',
      'A C–V curve’s accumulation plateau, divided by the area, is Cox; tox = εox/Cox.',
      'Catch errors by size: oxides are a few nm, thresholds a few tenths of a volt.',
    ],
    words: [
      { term: 'work function', means: 'the energy needed to pull an electron from a material out into vacuum' },
      { term: 'electron affinity', means: 'the energy from the bottom of the conduction band to vacuum; 4.05 eV for silicon' },
      { term: 'fixed oxide charge', means: 'charge trapped in the gate oxide that shifts the flat-band voltage' },
      { term: 'accumulation plateau', means: 'the flat top of a C–V curve, where the capacitance equals Cox times the area' },
      { term: 'sanity check', means: 'a quick test that an answer has a believable size before you trust it' },
    ],
    homework: {
      deed: 'Build a threshold-voltage calculator in a spreadsheet',
      how: '1) In a free spreadsheet (Google Sheets, Excel or LibreOffice Calc), make input cells for NA (cm⁻³), tox (nm) and the gate work function φm (V). 2) Add cells for φF, 2φF, Cox, the depletion term, VFB = φm − (4.05 + 0.56 + φF) and VT, using the constants on the board. 3) Check it against today’s example: NA = 10¹⁷, tox = 2 nm and VFB = −0.50 V must give VT ≈ 0.43 V. 4) Make a small table of VT for tox = 1, 2, 3 and 5 nm. 5) Save the file; you will reuse it in the project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'semi301-6',
    title: 'Practice: Pulling Numbers from Transistor Data',
    minutes: 14,
    goals: [
      'Extract VT from low-Vds data by the tangent method, correctly',
      'Find mobility times Cox and output resistance from measured points',
      'Spot when a formula is being used outside its region',
    ],
    steps: [
      {
        say: 'Lesson two gave you the square law and the square-root trick. Today you work real-looking data, the way a device engineer does every week.',
        board: {
          title: 'SEMI 301 · Lesson 6: Numbers from data',
          lines: [
            'VT from the linear region: the tangent method',
            'µnCox from saturation data',
            'Output resistance and intrinsic gain',
            'Using a formula outside its region',
          ],
        },
      },
      { say: 'There is more than one way to define VT from data. Fabs pick one method and stick to it, so numbers from week to week can be compared.' },
      {
        say: 'The most common is the linear-extrapolation method. Sweep Vgs at a small Vds, find the steepest point, and run its tangent down to zero current.',
        board: {
          title: 'Tangent (max-gm) method, small Vds',
          lines: [
            'Triode: ID = µnCox(W/L)(Vgs − VT − Vds/2)·Vds',
            'Tangent at max gm hits ID = 0 at Vgs = VT + Vds/2',
            'So VT = intercept − Vds/2',
            'Use a small Vds, typically 50 mV',
          ],
        },
      },
      { say: 'Most people forget the Vds over two. At 50 millivolts it is 25 millivolts, which is a lot when a spec allows plus or minus 30.' },
      {
        check: {
          ask: 'A sweep at Vds = 50 mV gives a max-gm tangent that crosses zero current at Vgs = 0.475 V. What is VT?',
          replies: ['0.450 V', '0.475 V', '0.500 V'],
          right: 0,
          why: 'The intercept is VT + Vds/2. Subtract 25 mV: VT = 0.475 − 0.025 = 0.450 V.',
        },
      },
      { say: 'A constant-current method is the other favorite: VT is the Vgs where ID reaches a set value, such as 100 nA times W/L. It is fast on a tester.' },
      {
        say: 'Now a worked example from saturation. If you know W/L and VT, one current gives you the process constant µnCox.',
        board: {
          title: 'Worked: µnCox from one point',
          lines: [
            'W/L = 10, VT = 0.45 V, ID = 250 µA at Vgs = 0.95 V',
            'Vov = 0.95 − 0.45 = 0.50 V',
            'µnCox = 2 ID / [(W/L) Vov²]',
            '= 500 µA / (10 × 0.25 V²) = 200 µA/V²',
          ],
        },
      },
      {
        solve: {
          title: 'Process constant from a PMOS',
          prompt: 'A PMOS has W/L = 20 and |VT| = 0.40 V. In saturation, at |Vgs| = 1.0 V, it carries |ID| = 360 µA. Find µpCox in µA/V².',
          answer: 100,
          unit: 'µA/V²',
          hints: [
            'Overdrive |Vov| = 1.0 − 0.40 = 0.60 V. Square it.',
            'µpCox = 2 × 360 ÷ (20 × 0.36).',
          ],
          solution: '|Vov| = 0.60 V, so Vov² = 0.36 V². µpCox = 2 |ID| ÷ [(W/L) Vov²] = 720 ÷ (20 × 0.36) = 720 ÷ 7.2 = 100 µA/V².',
          after: 'Half the NMOS value. Holes are slower, which is why PMOS devices are drawn wider.',
        },
      },
      { say: 'Always state the method beside the number: VT, linear extrapolation, Vds = 50 mV. A bare VT is half a fact.' },
      { say: 'Next, the slope in saturation. A real curve creeps upward. That slope sets the output resistance ro, and it limits an amplifier’s gain.' },
      {
        say: 'Take two points on the flat part of one curve. The ratio of the changes gives ro, and gm times ro is the best gain one transistor can give.',
        board: {
          title: 'Output resistance and intrinsic gain',
          lines: [
            'ro = ΔVds / ΔID   (in saturation, same Vgs)',
            'λ ≈ (ΔID / ΔVds) / ID',
            'Intrinsic gain = gm · ro',
            'Short channels: smaller ro, lower gain',
          ],
        },
      },
      {
        solve: {
          title: 'Output resistance',
          prompt: 'In saturation at fixed Vgs, a transistor carries 500 µA at Vds = 0.6 V and 530 µA at Vds = 1.2 V. What is its output resistance ro, in kΩ?',
          answer: 20,
          unit: 'kΩ',
          hints: [
            'ΔVds = 0.6 V and ΔID = 30 µA.',
            'ro = 0.6 V ÷ 30 × 10⁻⁶ A.',
          ],
          solution: 'ro = ΔVds ÷ ΔID = 0.6 ÷ (30 × 10⁻⁶) = 20,000 Ω = 20 kΩ. With gm = 2ID/Vov = 4 mS at Vov = 0.25 V, the intrinsic gain gm·ro is 80.',
          after: 'Twenty kilohms. Short-channel devices often sit far lower, and analog designers draw them longer to get gain back.',
        },
      },
      { say: 'The deepest trap is using a formula outside its region. The square law fails below threshold, and in short channels at high fields.' },
      {
        check: {
          ask: 'A device has VT = 0.45 V. A student uses the square law to predict ID at Vgs = 0.30 V and gets a negative overdrive squared. What is wrong?',
          replies: [
            'Nothing: square it and the sign goes away',
            'The device is below threshold, where current is exponential, not square law',
            'The student should use the triode formula instead',
          ],
          right: 1,
          why: 'At 0.30 V the device is off, in subthreshold. Squaring a negative overdrive gives a positive, wrong current. Below VT, ID falls by a decade per swing S.',
        },
      },
      { say: 'The fix is simple. Below threshold, use the exponential: each swing’s worth of gate below VT cuts the current by ten.' },
      { say: 'Always ask first: which region is this point in? Off, triode or saturation. Then pick the formula. Write the region next to every number.' },
      {
        note: {
          prompt: 'Write a three-line checklist you will use before trusting any number you pull from a transistor curve.',
          example: '1) Which region is this point in? 2) Did I correct for Vds/2 or use the agreed VT method? 3) Is the answer a sane size, with units?',
        },
      },
      { pause: PAUSE },
      { say: 'You extracted VT, µCox and ro the way the fab does. Next lesson, the short-channel numbers: DIBL, swing and the leakage budget.' },
    ],
    recap: [
      'Tangent method: run the max-gm tangent to zero current at small Vds, then subtract Vds/2 to get VT.',
      'With W/L and VT known, µCox = 2ID / [(W/L)Vov²] from one saturation point.',
      'ro = ΔVds/ΔID in saturation; gm·ro is the most gain one transistor can give.',
      'Name the region before choosing a formula: off, triode or saturation.',
    ],
    words: [
      { term: 'linear extrapolation method', means: 'finding VT by running the steepest tangent of a low-Vds ID–Vgs curve down to zero current' },
      { term: 'constant-current method', means: 'defining VT as the gate voltage where ID reaches a set current, such as 100 nA × W/L' },
      { term: 'process constant', means: 'µCox, the product of mobility and oxide capacitance, set by the process' },
      { term: 'output resistance', means: 'ro: the change in Vds per change in ID in saturation' },
      { term: 'intrinsic gain', means: 'gm·ro: the highest voltage gain a single transistor can give' },
    ],
    homework: {
      deed: 'Pull VT and the process constant from a real MOSFET datasheet',
      how: '1) Find the free datasheet of the 2N7000, a common small NMOS, from a maker such as onsemi or Diodes Incorporated. 2) Write down VGS(th) min, typical and max, and the test current it is defined at. 3) On the transfer-characteristics graph, read ID at two gate voltages. 4) In a spreadsheet, take √ID at each and extend the line to find VT; compare it with the sheet. 5) Write two sentences on why your number may differ (the method, temperature, part-to-part spread). Save the page and the link.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'semi301-7',
    title: 'Practice: DIBL, Swing and the Leakage Budget',
    minutes: 14,
    goals: [
      'Measure DIBL and subthreshold swing from two sweeps',
      'Turn per-device leakage into a chip’s idle power',
      'Avoid the log and unit slips that ruin leakage math',
    ],
    steps: [
      {
        say: 'Lesson three named the short-channel problems. Today you measure them and turn them into watts, which is what a manager will ask about.',
        board: {
          title: 'SEMI 301 · Lesson 7: The leakage budget',
          lines: [
            'DIBL and swing from two sweeps',
            'The 60 mV/decade floor, and why',
            'From nanoamps per device to watts per chip',
            'Log and unit slips',
          ],
        },
      },
      { say: 'Start with the floor. At room temperature no ordinary MOSFET turns off faster than about 60 millivolts per decade. Here is why.' },
      {
        say: 'Electrons spill over the source barrier by thermal energy, so current changes by e for every kT/q of barrier. Ten times needs ln 10 of those.',
        board: {
          title: 'The swing, and its floor',
          lines: [
            'S = ln(10) · (kT/q) · (1 + Cd/Cox)',
            'Floor: ln(10) × 25.9 mV = 59.6 mV/decade at 300 K',
            'Cd: depletion capacitance, εSi / Wd',
            'Good gate control: Cd/Cox small, S near 60',
            'Hot chip: kT/q grows, S grows',
          ],
        },
      },
      {
        solve: {
          title: 'Swing from the capacitor ratio',
          prompt: 'A planar transistor has a depletion capacitance 0.30 times its oxide capacitance (Cd/Cox = 0.30). At room temperature, using a 59.6 mV/decade floor, what is its subthreshold swing in mV/decade?',
          answer: 77.5,
          tolerance: 1,
          unit: 'mV/decade',
          hints: [
            'S = 59.6 × (1 + Cd/Cox).',
            '59.6 × 1.30.',
          ],
          solution: 'S = 59.6 × (1 + 0.30) = 59.6 × 1.30 = 77.5 mV/decade.',
          after: 'Wrap the gate around a fin and Cd/Cox falls. Good FinFETs reach the mid-60s.',
        },
      },
      { say: 'That 77.5 is typical of an older planar device. The bigger Cd/Cox, the more the body steals the gate’s control, and the lazier the turn-off.' },
      { say: 'Now DIBL from real sweeps. You take the transfer curve twice, at a low and a high drain voltage, and see how far the curve slides.' },
      {
        lab: {
          title: 'Two sweeps, two numbers',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has a short test transistor and will sweep its gate on a log current scale at two drain voltages.',
          steps: [
            {
              do: 'Sweep Vgs at Vds = 0.05 V',
              see: 'On the log scale the subthreshold part is a straight line. Current rises from 1 nA to 10 nA as Vgs goes from 0.20 V to 0.27 V.',
            },
            {
              do: 'Read the swing',
              ask: 'One decade of current over 70 mV of gate. What is S?',
              replies: ['70 mV/decade', '7 mV/decade', '0.27 V/decade'],
              right: 0,
              why: 'S is the gate voltage per tenfold change in current: 0.27 − 0.20 = 0.07 V, or 70 mV per decade.',
            },
            {
              do: 'Sweep again at Vds = 0.75 V',
              see: 'The same straight line, slid left. VT, by the constant-current method, reads 0.40 V at low Vds and 0.33 V at high Vds.',
            },
            {
              do: 'Work out DIBL',
              ask: 'VT dropped 70 mV while Vds rose 0.70 V. What is DIBL?',
              replies: ['70 mV/V', '100 mV/V', '49 mV/V'],
              right: 1,
              why: 'DIBL = ΔVT ÷ ΔVds = 70 mV ÷ 0.70 V = 100 mV/V. A good modern FinFET is nearer 30 to 50 mV/V.',
            },
          ],
          record: 'Write how DIBL and swing together decide the off current at the full supply voltage.',
          after: 'Now join them. A 70 mV slide at a 70 mV swing is one whole decade more leakage at full Vds.',
        },
      },
      { say: 'That is the key link. The off current at full Vdd is ten to the power of the DIBL shift over the swing, times what it would be without it.' },
      {
        check: {
          ask: 'DIBL shifts VT down by 140 mV at full Vdd, and the swing is 70 mV/decade. How much more does it leak than at low Vds?',
          replies: ['2 times', '10 times', '100 times'],
          right: 2,
          why: '140 mV ÷ 70 mV per decade = 2 decades, and two decades is 10 × 10 = 100 times more current.',
        },
      },
      { say: 'So DIBL hurts twice. It lowers VT where the device spends its off time, at full drain voltage, and that is exactly when leakage counts.' },
      {
        say: 'Now the budget. A chip leaks when idle because millions of transistors are off but not quite. Multiply it out.',
        board: {
          title: 'Worked: idle power of a chip',
          lines: [
            '10⁹ transistors off at any moment',
            'Each leaks 1 nA at Vdd = 0.75 V',
            'Total leak: 10⁹ × 10⁻⁹ A = 1 A',
            'Power: 1 A × 0.75 V = 0.75 W, doing nothing',
          ],
        },
      },
      {
        solve: {
          title: 'Leakage after a threshold cut',
          prompt: 'The chip on the board idles at 0.75 W. The team lowers VT by 85 mV for speed. The swing is 85 mV/decade. What is the new idle power, in watts?',
          answer: 7.5,
          tolerance: 0.1,
          unit: 'W',
          hints: [
            '85 mV at 85 mV per decade is one decade.',
            'One decade multiplies the leakage, and the idle power, by 10.',
          ],
          solution: 'ΔVT ÷ S = 85 ÷ 85 = 1 decade, a factor of 10. Idle power = 0.75 × 10 = 7.5 W.',
          after: 'In a phone that would empty the battery in a few hours with the screen off. This is why speed is never free.',
        },
      },
      { say: 'Real chips fight this by switching off the supply to idle blocks, called power gating, and by using slow, low-leak devices where speed is not needed.' },
      {
        say: 'And the slips. These are the ones I see most, in homework and in real design reviews.',
        board: {
          title: 'Log and unit slips',
          lines: [
            'mV and V mixed: 85 / 0.085 is not one decade',
            'ln used where log₁₀ is meant (or back)',
            'Per µm of width mixed with per device',
            'Forgetting that hot chips leak far more',
          ],
        },
      },
      { say: 'Leakage roughly doubles every 10 to 15 degrees in many processes. A budget done at 25 °C can be wrong by ten times at 85 °C.' },
      {
        check: {
          ask: 'A datasheet gives off current as 20 nA/µm. Your device is 0.2 µm wide. What is its off current?',
          replies: ['4 nA', '100 nA', '20 nA'],
          right: 0,
          why: 'Per-µm numbers scale with width: 20 nA/µm × 0.2 µm = 4 nA. Quoting 20 nA would mix per-µm with per-device.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do DIBL and the subthreshold swing work together to set a transistor’s leakage at full supply?',
          look: ['DIBL', 'swing', 'decade', 'threshold', 'drain'],
          model: 'DIBL lowers the threshold as the drain voltage rises. The swing says how much current grows for each millivolt of that drop. So the leakage at full supply rises by one decade for every swing’s worth of DIBL shift.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the last practice: sizing fins and nanosheets, and a habit for checking your own work before anyone else sees it.' },
    ],
    recap: [
      'S = ln(10)(kT/q)(1 + Cd/Cox): never below about 60 mV/decade at room temperature for an ordinary MOSFET.',
      'DIBL = ΔVT/ΔVds from two sweeps; at full Vdd it raises leakage by 10^(ΔVT/S).',
      'Idle power = off devices × leak per device × Vdd. Small leaks times a billion are watts.',
      'Keep mV with mV, log₁₀ with decades, per-µm with width, and say the temperature.',
    ],
    words: [
      { term: 'subthreshold swing', means: 'S: the gate voltage needed for a tenfold change in current below threshold' },
      { term: 'thermionic limit', means: 'the 60 mV/decade floor on swing at room temperature, set by thermal energy' },
      { term: 'depletion capacitance', means: 'Cd = εSi / Wd: the capacitance of the depleted layer under the gate' },
      { term: 'leakage budget', means: 'the idle power a chip is allowed, split among its blocks' },
      { term: 'idle power', means: 'the power a chip burns while doing no work, mostly from leakage' },
    ],
    homework: {
      deed: 'Build a leakage budget for a pretend chip in a spreadsheet',
      how: '1) In a spreadsheet, set up a chip with 10⁹ devices off, 1 nA each at 25 °C, and Vdd = 0.75 V. 2) Add rows for VT cuts of 0, 30, 60 and 90 mV, with swings of 70 and 85 mV/decade, and compute idle power for each. 3) Add a column for 85 °C, assuming leakage doubles every 12 °C (2^(60/12) = 32 times). 4) Chart it. 5) Write three sentences: which case is acceptable for a phone, and why temperature matters.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'semi301-8',
    title: 'Practice: Sizing Fins and Checking Your Work',
    minutes: 13,
    goals: [
      'Choose a number of fins for a target drive current',
      'Size a nanosheet width to a target effective width',
      'Run a four-step check on your own answer before handing it in',
    ],
    steps: [
      {
        say: 'Last practice lesson. Lesson four gave you fins and sheets. Today you size them to a target, and you learn to check your own work.',
        board: {
          title: 'SEMI 301 · Lesson 8: Size it, then check it',
          lines: [
            'Drive current per µm of effective width',
            'Fins come in whole numbers; sheets do not',
            'Worked, then you, then one alone',
            'A four-step self-check',
          ],
        },
      },
      { say: 'Designers think in current per micrometer of effective width. It lets you compare a planar device, a FinFET and a nanosheet on one scale.' },
      {
        say: 'Here is the worked case. The drive number is an example in the right range for a modern logic process.',
        board: {
          title: 'Worked: fins for 500 µA',
          lines: [
            'Drive: 1.0 mA per µm of Weff (example)',
            'One fin: 2 × 50 + 6 = 106 nm = 0.106 µm',
            'Per fin: 1.0 × 0.106 = 106 µA',
            '500 ÷ 106 = 4.7, so round UP: 5 fins',
          ],
        },
      },
      { say: 'Round up, never down. Four fins give 424 microamps, short of the target. A device that misses its drive makes the circuit slow.' },
      {
        check: {
          ask: 'With 106 µA per fin, a block needs at least 300 µA. How many fins?',
          replies: ['2', '3', '4'],
          right: 1,
          why: '300 ÷ 106 = 2.8. Round up: 3 fins give 318 µA. Two would give only 212 µA.',
        },
      },
      { say: 'Fins are also tied to a fixed pitch, the spacing set by the process. More fins take more area, so a fin is never added for nothing.' },
      { say: 'This whole-fin rule is called width quantization. It is a real limit on FinFET designers, and it is one reason nanosheets arrived.' },
      {
        say: 'Nanosheet width is drawn, like an old planar device. Need a little more current? Make the sheets a little wider.',
        board: {
          title: 'Nanosheet sizing',
          lines: [
            'Weff = sheets × 2(W + T)',
            'T is fixed by the process; W is drawn',
            'Solve for W: W = Weff / (2 × sheets) − T',
          ],
        },
      },
      { say: 'Now you do one. Use the formula on the board.' },
      {
        solve: {
          title: 'Nanosheet width for a target',
          prompt: 'A nanosheet device has 3 stacked sheets, each 5 nm thick. The design needs Weff = 600 nm, where each sheet gives 2(W + T). What sheet width W, in nm, does it need?',
          answer: 95,
          unit: 'nm',
          hints: [
            'Three sheets share 600 nm, so each sheet gives 200 nm.',
            '200 = 2(W + 5), so W + 5 = 100.',
          ],
          solution: 'Per sheet: 600 ÷ 3 = 200 nm. 2(W + 5) = 200, so W + 5 = 100 and W = 95 nm.',
          after: 'Ninety-five nanometers. No fin count could land on that exactly.',
        },
      },
      {
        solve: {
          title: 'Drive from a nanosheet stack',
          prompt: 'One more, on your own. A device has 4 sheets, each 40 nm wide and 6 nm thick. At 1.0 mA per µm of Weff, what is its drive current, in µA?',
          answer: 368,
          unit: 'µA',
          hints: [
            'Each sheet gives 2(W + T) = 2(40 + 6) nm.',
            'Weff = 4 × 92 = 368 nm = 0.368 µm. Multiply by 1.0 mA/µm.',
          ],
          solution: 'Per sheet 2 × 46 = 92 nm; Weff = 4 × 92 = 368 nm = 0.368 µm. Drive = 1.0 mA/µm × 0.368 µm = 0.368 mA = 368 µA.',
        },
      },
      {
        say: 'Now the habit that separates a good engineer from a fast one. Before an answer leaves your desk, run four checks.',
        board: {
          title: 'Four checks before you hand it in',
          lines: [
            'Units: carry them through every line',
            'Size: is it a believable number?',
            'Limits: does it act right at an extreme?',
            'Second route: get it another way',
          ],
        },
      },
      { say: 'A limit check on the fin formula: a fin with zero height should give just its top width. 2 × 0 + Wfin = Wfin. The formula passes.' },
      { say: 'A second route: count the gate’s contact by hand. Up one side, across the top, down the other. Same 106 nm. Two routes agreeing is strong.' },
      {
        check: {
          ask: 'A student finds one fin carries 106 mA. Which check catches it first?',
          replies: [
            'The limit check',
            'The size check: one fin carrying a tenth of an amp is absurd',
            'None: it is correct',
          ],
          right: 1,
          why: 'A single fin carries tens to about a hundred microamps. 106 mA is a thousand times too big: a µA and mA slip a size check catches at a glance.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do FinFET designers round the fin count up, and how do nanosheets ease that limit?',
          look: ['whole', 'fins', 'width', 'target', 'sheet'],
          model: 'A FinFET’s width only comes in whole fins, so to meet a minimum current you round up and accept a bit extra. Nanosheet width is drawn, so you can set the sheet width to hit the target closely.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends practice. Next unit, the job itself: a lot of real wafers, a manager waiting, and a decision to make from test data.' },
    ],
    recap: [
      'Compare devices by current per µm of effective width.',
      'Fin count = target ÷ current per fin, rounded up. Width comes in whole fins.',
      'Nanosheet width is drawn: solve 2(W + T) × sheets = Weff for W.',
      'Before handing in: units, size, limits and a second route.',
    ],
    words: [
      { term: 'drive current', means: 'the on current a transistor delivers, often quoted per µm of width' },
      { term: 'width quantization', means: 'the rule that a FinFET’s width comes only in whole fins' },
      { term: 'limit check', means: 'testing a formula at an extreme where the answer is known' },
      { term: 'order of magnitude', means: 'the rough size of a number, to the nearest power of ten' },
    ],
    homework: {
      deed: 'Size devices for four targets and check each answer two ways',
      how: '1) Take 1.0 mA per µm of Weff, fins 50 nm tall and 6 nm wide, and nanosheets 5 nm thick in stacks of 3. 2) For targets of 150, 400, 800 and 1,000 µA, find the fin count (rounded up) and the sheet width that hits each one. 3) For every answer, write the four checks: units, size, a limit and a second route. 4) Mark which target a FinFET overshoots most. Keep the page or file; it is your record.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'semi301-9',
    title: 'On the Job: Reading a Lot’s Parametric Test Data',
    minutes: 14,
    goals: [
      'Read wafer parametric test data against its spec limits',
      'Calculate process capability (Cpk) and say what it means',
      'Report a finding to a manager in a short, honest email',
    ],
    steps: [
      {
        say: 'Unit three is the job. Today you are a device engineer in a fab, and a lot of 25 wafers has just come off the parametric tester.',
        board: {
          title: 'SEMI 301 · Lesson 9: Parametric test data',
          lines: [
            'The case: lot 4127, VT running high at the edge',
            'Scribe-line test structures and the tester',
            'Spec limits, wafer maps and Cpk',
            'Result: an email to your manager',
          ],
        },
      },
      { say: 'The case. Your manager, Priya, writes at 7 a.m.: the overnight test of lot 4127 flagged NMOS VT. Can the lot ship to the next step, or not?' },
      { say: 'Between the chips on every wafer run narrow strips called scribe lines. They hold test transistors and capacitors, cut away when the wafer is diced.' },
      {
        say: 'An automatic tester probes those structures at a few sites per wafer. Fabs call it wafer acceptance test, or parametric test.',
        board: {
          title: 'What the tester measures',
          lines: [
            'VT (lin and sat), Ion, Ioff for each device flavor',
            'Oxide C–V, sheet and contact resistance',
            'Usually 5 to 13 sites per wafer',
            'Each parameter has spec limits: LSL and USL',
            'Results land in a database; you pull them to a table',
          ],
        },
      },
      { say: 'The tools are ordinary: a statistics program such as JMP, or Python or a spreadsheet, and a wafer map that colors each site by its value.' },
      {
        lab: {
          title: 'Probing the scribe line',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has wafer 7 of the lot loaded and will step across it, measuring the same NMOS at nine sites.',
          steps: [
            {
              do: 'Probe the five center sites',
              see: 'VT reads 0.405, 0.410, 0.412, 0.408 and 0.415 V. The spec is 0.40 ± 0.04 V, so 0.36 to 0.44 V.',
            },
            {
              do: 'Probe the four edge sites',
              see: 'VT reads 0.432, 0.436, 0.429 and 0.438 V: still inside the limit, but crowded against the top of it.',
            },
            {
              do: 'Look at the wafer map',
              ask: 'The center is near target and every edge site is high. What does that pattern point to?',
              replies: [
                'A process that varies across the wafer, such as oxide or implant uniformity',
                'A broken tester',
                'Random noise in each measurement',
              ],
              right: 0,
              why: 'A ring pattern, center against edge, is a signature of a tool’s uniformity: an oxide a bit thicker or an implant a bit heavier at the edge. Noise would scatter at random.',
            },
            {
              do: 'Check a C–V structure at the edge',
              see: 'The edge capacitor’s plateau is about 3 percent lower than the center’s, so the oxide is about 3 percent thicker out there.',
            },
          ],
          record: 'Note what you would check next to confirm the cause, and who you would ask.',
          after: 'Thicker oxide raises VT, but at 2 nm only by a few mV, not 25. So suspect the well implant at the edge too, not just the furnace.',
        },
      },
      { say: 'Being in spec today is not the whole story. The question a fab asks is how close to the limits the process runs. That is capability.' },
      {
        say: 'Process capability, Cpk, compares the room to the nearer limit with three standard deviations of spread.',
        board: {
          title: 'Process capability',
          lines: [
            'Cpk = min(USL − mean, mean − LSL) / (3σ)',
            'Cpk ≥ 1.33: a capable process (a common target)',
            'Cpk = 1: the 3σ tail just touches a limit',
            'Cpk < 1: some parts will fall out of spec',
          ],
        },
      },
      {
        solve: {
          title: 'Cpk for the lot',
          prompt: 'Across the lot, NMOS VT has a mean of 0.415 V and a standard deviation of 0.010 V. The limits are LSL = 0.36 V and USL = 0.44 V. What is Cpk?',
          answer: 0.833,
          tolerance: 0.01,
          hints: [
            'USL − mean = 0.025 V. Mean − LSL = 0.055 V. Take the smaller.',
            'Cpk = 0.025 ÷ (3 × 0.010).',
          ],
          solution: 'USL − mean = 0.44 − 0.415 = 0.025 V; mean − LSL = 0.055 V. The smaller is 0.025. Cpk = 0.025 ÷ 0.030 = 0.83.',
          after: 'Below 1. Every wafer passed, yet the process is not capable: about 1 site in 160 is expected above the limit.',
        },
      },
      {
        check: {
          ask: 'Every site on lot 4127 is inside the spec limits, but Cpk is 0.83. What is the honest reading?',
          replies: [
            'All is well: nothing failed',
            'The lot passes, but the process is drifting toward a limit and needs action',
            'The whole lot must be scrapped',
          ],
          right: 1,
          why: 'Passing sites mean the lot can move on. A Cpk under 1 means the spread is too close to a limit, so the cause must be found before lots start failing.',
        },
      },
      { say: 'Fabs track each parameter on a control chart, lot after lot, with limits set from the process itself. A run of points drifting one way is a warning.' },
      { say: 'Now ethics. Never drop an awkward site, or retest until a number passes, to make a lot look good. Data integrity is a firing matter in every fab.' },
      { say: 'If you exclude a point, say why in writing: a probe that missed its pad, a site on a known scratch. Others must be able to check your choice.' },
      {
        check: {
          ask: 'Suppose one edge site had read 0.452 V, above the limit. A colleague says to delete it, since the lot otherwise passes. What do you do?',
          replies: [
            'Delete it: one site is not important',
            'Retest until it passes',
            'Keep it, report it, and check the probe and the site before deciding',
          ],
          right: 2,
          why: 'A real out-of-spec reading is information. Check for a measuring fault with a documented reason. If there is none, report it and let the disposition process decide.',
        },
      },
      {
        say: 'Now the email to Priya. Lead with the answer, give the numbers, name the cause you suspect and the next step.',
        board: {
          title: 'The email',
          lines: [
            'Lot 4127: all sites in spec; OK to move on',
            'VT edge sites 0.43–0.44 V vs USL 0.44; Cpk 0.83',
            'Edge oxide ~3% thicker: explains only a few mV',
            'Next: implant and furnace uniformity checks',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your four-sentence email to Priya: the decision, the numbers, the suspected cause and the next step.',
          example: 'Lot 4127 can move on: every VT site is in spec. Edge sites run 0.43 to 0.44 V against a 0.44 V limit, and Cpk is 0.83. The edge oxide is only about 3% thicker, too little to explain it, so I suspect the well implant. I have asked for implant and furnace uniformity checks before the next lot.',
        },
      },
      { pause: PAUSE },
      { say: 'That is a morning in a fab: physics, statistics and a clear note. Next, the other side of the wall: a circuit designer choosing transistors.' },
    ],
    recap: [
      'Parametric test probes scribe-line structures at several sites per wafer: VT, Ion, Ioff, C–V and more.',
      'A wafer map’s pattern, such as center against edge, points to a tool and a cause.',
      'Cpk = min(USL − mean, mean − LSL)/(3σ). Under 1 means trouble ahead even if all parts pass.',
      'Never drop or retest data to pass a lot. Report the answer first, then numbers, cause and next step.',
    ],
    words: [
      { term: 'parametric test', means: 'electrical tests of scribe-line structures that check the process, also called wafer acceptance test' },
      { term: 'scribe line', means: 'the narrow strip between chips that holds test structures and is cut away at dicing' },
      { term: 'wafer map', means: 'a picture of a wafer with each test site colored by its value' },
      { term: 'Cpk', means: 'process capability: the distance to the nearer spec limit over three standard deviations' },
      { term: 'control chart', means: 'a running plot of a parameter, lot by lot, with limits that flag a drift' },
      { term: 'data integrity', means: 'keeping data complete and unaltered, with every exclusion explained' },
    ],
    homework: {
      deed: 'Analyze nine wafer sites, compute Cpk and write the email',
      how: '1) In a spreadsheet, enter nine VT readings: center 0.405, 0.410, 0.412, 0.408, 0.415 V and edge 0.432, 0.436, 0.429, 0.438 V. 2) Compute the mean and standard deviation (STDEV.S), and Cpk against limits of 0.36 and 0.44 V. 3) Lay the values out in a 3 × 3 grid shaped like a wafer and color them with conditional formatting. 4) Write a four-sentence email to a manager: decision, numbers, suspected cause, next step. Save the file and the email text.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'semi301-10',
    title: 'On the Job: Choosing Transistor Flavors from a PDK',
    minutes: 14,
    goals: [
      'Say what a process design kit holds and how designers use it',
      'Weigh threshold flavors and process corners for a real block',
      'Recommend a device choice to a designer, with numbers',
    ],
    steps: [
      {
        say: 'Today you cross to the design side. A circuit designer needs your help choosing transistors from the foundry’s kit.',
        board: {
          title: 'SEMI 301 · Lesson 10: Flavors and corners',
          lines: [
            'The case: an always-on block in a smartwatch chip',
            'What a PDK holds',
            'Threshold flavors: speed against leakage',
            'Corners: designing for the worst chip, not the average',
          ],
        },
      },
      { say: 'The case. Marco designs the always-on sensor block of a smartwatch chip. It counts steps all day while the main processor sleeps.' },
      { say: 'He asks you: which transistors should he use? It must run at a modest clock, and the battery must last for days.' },
      {
        say: 'A foundry hands designers a process design kit, a PDK. It is everything needed to design for that process without seeing the fab.',
        board: {
          title: 'Inside a PDK',
          lines: [
            'Device models for SPICE (e.g. BSIM-CMG for FinFETs)',
            'Design rules and the layers of the layout',
            'Corners: fast, typical and slow models',
            'Device flavors: several thresholds, I/O devices',
            'Covered by a confidentiality agreement',
          ],
        },
      },
      { say: 'Commercial PDKs are confidential, and you never pass one on. Open ones exist too, such as SkyWater’s SKY130, free for anyone to learn on.' },
      {
        say: 'Most processes offer the same transistor at several thresholds. They differ by implant or gate metal, the knobs from lesson five.',
        board: {
          title: 'Threshold flavors (example trend)',
          lines: [
            'ULVT, LVT: fastest, leakiest',
            'SVT (standard): the middle',
            'HVT: slower, leaks far less',
            'Each step: often near 10× in leakage',
          ],
        },
      },
      {
        check: {
          ask: 'Marco’s block runs slowly but is on all day, every day. Which flavor fits it best?',
          replies: [
            'ULVT, for the most speed',
            'HVT, because idle leakage drains the battery and speed is not needed',
            'It makes no difference',
          ],
          right: 1,
          why: 'An always-on block spends its life mostly idle, so leakage dominates its energy. HVT trades speed it does not need for leakage it cannot afford.',
        },
      },
      { say: 'Why so much? Recall lesson seven: each cut in VT of one swing’s worth multiplies leakage by ten. The flavors are spaced about that far apart.' },
      { say: 'Let us put numbers on it. Leakage values here are examples; a real choice uses the PDK’s own models at the right temperature.' },
      {
        solve: {
          title: 'Leakage power of the block',
          prompt: 'Marco’s block has 20 million transistors, about all of them off at any time. With SVT devices each leaks 0.5 nA at 0.75 V. What is the block’s leakage power, in mW?',
          answer: 7.5,
          tolerance: 0.1,
          unit: 'mW',
          hints: [
            'Total current = 20 × 10⁶ × 0.5 × 10⁻⁹ A.',
            'That is 10 mA. Multiply by 0.75 V.',
          ],
          solution: 'I = 2 × 10⁷ × 5 × 10⁻¹⁰ = 10⁻² A = 10 mA. P = 10 mA × 0.75 V = 7.5 mW. With HVT, ten times less: 0.75 mW.',
          after: 'A whole smartwatch averages a few tens of mW. One small block taking 7.5 mW all day is far too much. HVT it is.',
        },
      },
      { say: 'But HVT is slower. Delay goes roughly as the load charge over the drive current. Less current means a longer delay.' },
      {
        solve: {
          title: 'How much slower',
          prompt: 'An HVT device delivers 30 percent less drive current than SVT. If gate delay scales as 1 ÷ Ion, how much longer is the delay, in percent?',
          answer: 43,
          tolerance: 1,
          unit: '%',
          hints: [
            'Ion drops to 0.70 of its value.',
            'Delay rises by 1 ÷ 0.70 = 1.43.',
          ],
          solution: 'New Ion = 0.70 Ion. Delay ∝ 1/Ion, so it grows by 1 ÷ 0.70 = 1.43, about 43 percent longer.',
          after: 'Forty-three percent slower is fine at a step counter’s clock. Speed-critical paths can still use a few LVT cells.',
        },
      },
      {
        say: 'Last, corners. No two wafers are the same, so the PDK gives models for fast and slow extremes. A design must work at all of them.',
        board: {
          title: 'Process corners',
          lines: [
            'TT: typical NMOS, typical PMOS',
            'FF, SS: both fast, both slow',
            'FS, SF: one fast, one slow',
            'Timing: check SS, low voltage, worst temperature',
            'Leakage: check FF at high temperature',
          ],
        },
      },
      {
        check: {
          ask: 'Marco wants the worst-case leakage for his battery estimate. Which corner and temperature?',
          replies: [
            'SS at room temperature',
            'TT at 25 °C',
            'FF at high temperature',
          ],
          right: 2,
          why: 'Fast devices have the lowest thresholds and leak most, and leakage climbs steeply with heat. FF and hot is the worst case for leakage.',
        },
      },
      { say: 'Mixing flavors is normal. Many chips are mostly HVT and SVT, with low-VT cells only on the few paths that set the clock speed.' },
      {
        note: {
          prompt: 'Write your recommendation to Marco in three or four sentences: the flavor, the leakage numbers, the speed cost, and which corner you checked.',
          example: 'Use HVT for the always-on block. With SVT it would leak about 7.5 mW, and HVT cuts that about ten times. It is about 43% slower, which the 32 kHz clock easily allows. Please check leakage at FF and high temperature with the PDK models.',
        },
      },
      { pause: PAUSE },
      { say: 'You just did what device and design engineers do together every day. Next: tuning a simulator until it tells the truth.' },
    ],
    recap: [
      'A PDK holds a process’s device models, design rules, corners and flavors. Commercial ones are confidential.',
      'Lower-VT flavors are faster and leak more, often about ten times per step.',
      'Leakage power = devices × leak each × Vdd; delay scales roughly as 1/Ion.',
      'Check timing at the slow corner and leakage at the fast corner, hot.',
    ],
    words: [
      { term: 'PDK', means: 'process design kit: a foundry’s models, rules and libraries for designing in its process' },
      { term: 'threshold flavor', means: 'one of several versions of a transistor with different VT, such as LVT, SVT or HVT' },
      { term: 'process corner', means: 'a set of models for fast or slow extremes of the process, such as SS or FF' },
      { term: 'BSIM-CMG', means: 'the industry-standard compact model for multi-gate devices such as FinFETs' },
      { term: 'always-on block', means: 'a part of a chip that keeps running while the rest sleeps' },
    ],
    homework: {
      deed: 'List the device flavors of an open PDK and write a recommendation',
      how: '1) Open the free documentation of the SkyWater SKY130 open-source PDK. 2) Find the list of 1.8 V NMOS and PMOS devices and note the flavors offered (for example standard, low-VT and high-VT). 3) In a short table, write each device’s name and what it is for. 4) Write a three-sentence recommendation to a designer of an always-on block, naming the flavor and which corner to check. Save the table and the note.',
      link: 'https://skywater-pdk.readthedocs.io/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'semi301-11',
    title: 'On the Job: Calibrating a Device Simulation',
    minutes: 14,
    goals: [
      'Calibrate a simulation to measured data in the right order',
      'Measure the fit with an RMS error and plan a set of runs',
      'Keep a calibration log another engineer could follow',
    ],
    steps: [
      {
        say: 'Lesson four said simulators are tuned against real data. Today you do that tuning, the way a TCAD engineer does it at work.',
        board: {
          title: 'SEMI 301 · Lesson 11: Calibrating TCAD',
          lines: [
            'The case: first silicon of a new fin design is back',
            'Fit in order: structure, then low field, then high',
            'Measuring the fit: RMS error',
            'The log, and the honesty of a fit',
          ],
        },
      },
      { say: 'The case. Your team lead, Amara, says first wafers of a new fin design have been measured. Calibrate the simulator before it predicts the next one.' },
      { say: 'The tools are commercial suites such as Synopsys Sentaurus or Silvaco, or open ones such as DEVSIM. The method is the same in all of them.' },
      {
        say: 'Calibrate in an order, from the things that depend on the fewest knobs to the most. Fit them all at once and you can fit anything, wrongly.',
        board: {
          title: 'The calibration order',
          lines: [
            '1. Structure: match fin size and oxide to cross-sections',
            '2. C–V: oxide thickness and doping',
            '3. ID–Vg at low Vds: VT and low-field mobility',
            '4. Subthreshold: swing, interface traps',
            '5. ID–Vg at high Vds: velocity saturation, DIBL',
          ],
        },
      },
      { say: 'Step one uses images: a cross-section of a real fin, cut with an ion beam and imaged in an electron microscope. Simulate the shape you really made.' },
      {
        check: {
          ask: 'Your simulated VT is 60 mV off from measurement. Before touching mobility, what should you check?',
          replies: [
            'The C–V fit: oxide thickness and doping set VT',
            'The high-Vds current',
            'The color scheme of the plots',
          ],
          right: 0,
          why: 'VT rests on oxide, doping and gate work function. Fix those against C–V first. Mobility changes the current above threshold, not where it starts.',
        },
      },
      {
        say: 'How good is a fit? Compute the error at each point, then the root mean square. One number you can track as you tune.',
        board: {
          title: 'RMS error',
          lines: [
            'Error at each point: (sim − meas) / meas, in %',
            'RMS = √(mean of the squared errors)',
            'Fit on a log scale for subthreshold current',
            'Typical target: a few percent above threshold',
          ],
        },
      },
      {
        solve: {
          title: 'RMS error of a fit',
          prompt: 'At three gate voltages, the simulated current differs from the measured by +4%, −2% and +4%. What is the RMS error, in percent?',
          answer: 3.46,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'Square each: 16, 4 and 16. Take their mean.',
            'Mean = 36 ÷ 3 = 12. Take the square root.',
          ],
          solution: 'Squares: 16, 4, 16. Mean = 36 ÷ 3 = 12. RMS = √12 = 3.46%.',
          after: 'About three and a half percent. Note that the +4s weigh more than the −2: squaring punishes large misses.',
        },
      },
      { say: 'Next, plan the runs. A design of experiments, or DOE, varies a few knobs in a grid, so you learn how each one moves the result.' },
      {
        solve: {
          title: 'Planning the split',
          prompt: 'You will simulate 3 oxide thicknesses times 4 implant doses. Each run takes 2 hours, and you have 4 licenses running at once. How many hours does the whole split take?',
          answer: 6,
          unit: 'hours',
          hints: [
            '3 × 4 = 12 runs.',
            '12 runs ÷ 4 at a time = 3 rounds of 2 hours each.',
          ],
          solution: '3 × 4 = 12 runs. Four at a time is 3 rounds. 3 × 2 hours = 6 hours.',
          after: 'Start it before lunch and read it before you leave. Planning the grid first saves days.',
        },
      },
      { say: 'Here is the trap. Any simulator has dozens of knobs. Turn enough of them and you can match any curve, with values that are physically wrong.' },
      { say: 'A fit with an impossible mobility, or a doping the fab never used, will predict the next design badly. That is called overfitting.' },
      {
        check: {
          ask: 'To match one stubborn curve, a colleague sets mobility to twice the value silicon can reach. The fit is now perfect. What is the problem?',
          replies: [
            'None: a perfect fit is the goal',
            'It only slows the simulation',
            'The model is now wrong physics, so its predictions for the next design cannot be trusted',
          ],
          right: 2,
          why: 'A calibration is useful only if its parameters are physical. Forcing a fit hides the real cause, such as a wrong shape or missing resistance, and the error returns later.',
        },
      },
      {
        say: 'Keep a calibration log. Every run: the date, the deck version, what you changed, why, and the error before and after. Put decks under version control.',
        board: {
          title: 'The calibration log',
          lines: [
            'Date, deck version (git commit), data set used',
            'What changed and why',
            'RMS error before and after, per curve',
            'Open questions and what you did not fit',
          ],
        },
      },
      { say: 'The log is your handoff. If you are out sick, Amara should be able to pick up where you stopped, and know which parts to trust.' },
      {
        explain: {
          ask: 'In your own words: why do you calibrate C–V and threshold before high-field current, and why must the parameters stay physical?',
          look: ['order', 'oxide', 'mobility', 'physical', 'predict'],
          model: 'Each later curve depends on the earlier knobs, so fitting the simple ones first pins them down and stops one knob hiding another’s error. The point is to predict new designs, so the values must be ones real silicon can have, or the predictions will be wrong.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the last job lesson: a part has failed in a customer’s hands, and you must find out why.' },
    ],
    recap: [
      'Calibrate in order: structure, C–V, low-Vds current, subthreshold, high-Vds current.',
      'Track the fit with an RMS error; use a log scale below threshold.',
      'Plan runs as a design of experiments; count runs, licenses and hours first.',
      'Keep parameters physical, and log every change with its reason and its error.',
    ],
    words: [
      { term: 'TCAD', means: 'technology computer-aided design: software that simulates how devices are made and how they behave' },
      { term: 'calibration', means: 'tuning a model’s parameters until it matches measured data' },
      { term: 'RMS error', means: 'the square root of the mean of the squared errors, one number for a fit' },
      { term: 'design of experiments', means: 'a planned grid of runs that varies a few factors to learn each one’s effect' },
      { term: 'overfitting', means: 'forcing a model to match data with unrealistic values, so it predicts badly' },
    ],
    homework: {
      deed: 'Calibrate a simple transistor model to data and keep a log',
      how: '1) In a spreadsheet, enter measured saturation data: Vgs = 0.7, 0.8, 0.9, 1.0 and 1.1 V give ID = 42, 88, 163, 248 and 362 µA. 2) Model it as ID = ½ k (Vgs − VT)², with cells for k (A/V²) and VT. 3) Add a column of percent error and a cell for the RMS error. 4) Tune VT first, then k, until the RMS error is under 5 percent. 5) Keep a log of each try: what you changed, why, and the error after. You should land near VT = 0.5 V and k = 2 mA/V².',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'semi301-12',
    title: 'On the Job: Reliability and a Field Return',
    minutes: 14,
    goals: [
      'Name the main ways a transistor wears out',
      'Use an Arrhenius factor to relate a stress test to years of use',
      'Write a short failure-analysis report that a customer can trust',
    ],
    steps: [
      {
        say: 'A transistor that works on day one can drift over years. Today, reliability: how devices wear out, and what to do when a customer’s part fails.',
        board: {
          title: 'SEMI 301 · Lesson 12: Reliability',
          lines: [
            'The case: a car maker returns three failed parts',
            'How transistors wear out',
            'Stress tests and acceleration',
            'Result: a failure-analysis report',
          ],
        },
      },
      { say: 'The case. A car maker returns three controller chips that failed after two years. Your manager, Luis, wants a cause and a fix by Friday.' },
      {
        say: 'Transistors wear out in a few well-known ways. Each leaves a different fingerprint in the data.',
        board: {
          title: 'How transistors wear out',
          lines: [
            'BTI: charge traps build under gate bias; |VT| drifts',
            'NBTI: the PMOS form, worst when hot',
            'Hot carriers: fast carriers near the drain damage the oxide',
            'TDDB: the gate oxide finally breaks down',
            'Wires wear too: electromigration',
          ],
        },
      },
      { say: 'BTI, bias temperature instability, is the big one in modern chips. A PMOS held on while hot slowly gains threshold, and the circuit slows.' },
      {
        lab: {
          title: 'Watching a threshold drift',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has a PMOS on a heated chuck at 125 °C and will stress it with a strong negative gate voltage.',
          steps: [
            {
              do: 'Measure |VT| before stress',
              see: '|VT| reads 0.400 V.',
            },
            {
              do: 'Stress for 1,000 seconds, then measure',
              see: '|VT| reads 0.425 V. Stress again to 10,000 seconds: 0.437 V.',
            },
            {
              do: 'Compare the two steps',
              ask: 'The first 1,000 s gave 25 mV; the next 9,000 s gave only 12 mV more. What kind of law is this?',
              replies: [
                'A straight line in time',
                'A power law: the drift slows as traps fill',
                'It is noise',
              ],
              right: 1,
              why: 'BTI shift grows roughly as a small power of time, often near t^0.15 to t^0.25. That is why engineers plot it on log axes and extrapolate to ten years.',
            },
            {
              do: 'Remove the stress and wait',
              see: 'After a few minutes, |VT| falls back to 0.430 V. Part of the shift recovers when the stress is removed.',
            },
          ],
          record: 'Note why measuring quickly after stress matters for BTI.',
          after: 'Recovery is why BTI tests must measure within milliseconds. A slow measurement hides part of the damage.',
        },
      },
      { say: 'No one waits ten years to test a part. Engineers stress parts hot, at high voltage, and use physics to say how much faster they age.' },
      {
        say: 'For heat, the usual law is Arrhenius. The activation energy Ea depends on the failure mechanism.',
        board: {
          title: 'Acceleration by temperature',
          lines: [
            'AF = exp[ (Ea/k)(1/Tuse − 1/Tstress) ]',
            'k = 8.617 × 10⁻⁵ eV/K; temperatures in kelvin',
            'Ea: often 0.5 to 1 eV, depending on mechanism',
            'HTOL: e.g. 1,000 hours at 125 °C (JEDEC JESD47)',
          ],
        },
      },
      {
        solve: {
          title: 'How long is 1,000 hours?',
          prompt: 'Ea = 0.7 eV, Tuse = 55 °C (328.15 K), Tstress = 125 °C (398.15 K), k = 8.617 × 10⁻⁵ eV/K. What is the acceleration factor AF?',
          answer: 77.7,
          tolerance: 1.5,
          hints: [
            '1/328.15 − 1/398.15 = 0.0030474 − 0.0025116 = 0.0005358 per K.',
            'Ea/k = 0.7 ÷ 8.617 × 10⁻⁵ = 8,123. Multiply, then take e to that power.',
          ],
          solution: '1/Tuse − 1/Tstress = 0.0005358 K⁻¹. Ea/k = 8,123 K. Product = 4.35. AF = e^4.35 = 77.7. So 1,000 hours at 125 °C stands for about 77,700 hours, near 9 years, at 55 °C.',
          after: 'About nine years from six weeks. The answer rests entirely on Ea, so it must come from data, not a guess.',
        },
      },
      {
        check: {
          ask: 'Your estimate used Ea = 0.7 eV. If the true mechanism has a smaller Ea, what happens to the acceleration factor?',
          replies: [
            'It shrinks: the stress test stood for fewer real years',
            'It grows',
            'It does not depend on Ea',
          ],
          right: 0,
          why: 'Ea multiplies the exponent. A smaller Ea gives a smaller AF, so the same 1,000 hours covers less real life. Guessing a high Ea flatters the part.',
        },
      },
      { say: 'Cars set a higher bar. Automotive chips are qualified to the AEC-Q100 standard, with wider temperature ranges and tighter limits.' },
      { say: 'Back to the returns. Failure analysis goes from outside in: confirm the failure, test it electrically, then image and slice it to find the spot.' },
      { say: 'Here the electrical test shows slow PMOS paths and raised |VT|. The parts ran hot near the engine. Your finding: NBTI beyond the design margin.' },
      {
        say: 'Car makers expect a structured report. A common format is the 8D: eight steps from the team to the lasting fix.',
        board: {
          title: 'The report (8D, short form)',
          lines: [
            'Problem: what failed, how many, where and when',
            'Containment: what protects customers now',
            'Root cause, with the evidence',
            'Corrective action, and how you verified it',
            'Prevention: what changes so it cannot recur',
          ],
        },
      },
      {
        check: {
          ask: 'The root cause is not yet proven, but Luis wants the report out today. What should it say?',
          replies: [
            'State NBTI as certain to close the case',
            'Give the leading cause as a hypothesis, the evidence so far, and when it will be confirmed',
            'Send nothing until everything is proven',
          ],
          right: 1,
          why: 'A customer needs to know now, and needs to trust you later. Say what is known, what is suspected, and when you will know more. Never present a guess as proof.',
        },
      },
      { say: 'Safety is the point. A part that slows in a brake or steering controller can hurt people. Raise a concern early, even when it is unwelcome.' },
      {
        note: {
          prompt: 'Write the five short lines of the report for the three returned parts: problem, containment, root cause, corrective action, prevention.',
          example: 'Problem: 3 controllers slow after 2 years near the engine. Containment: screen stock at high temperature. Root cause: NBTI shift beyond margin (suspected, confirming by stress test). Action: add timing margin at hot corner. Prevention: qualify with mission profile at 150 °C.',
        },
      },
      { pause: PAUSE },
      { say: 'That completes the job unit. Next, your own project: you will design a transistor yourself, from a spec to a finished report.' },
    ],
    recap: [
      'Transistors wear out by BTI, hot carriers and oxide breakdown; NBTI in hot PMOS devices is a leading cause of slowdown.',
      'BTI drift follows a power law in time and partly recovers, so measure fast.',
      'AF = exp[(Ea/k)(1/Tuse − 1/Tstress)]; the result rests on a well-founded Ea.',
      'Report problem, containment, root cause with evidence, fix and prevention. Never state a guess as proof.',
    ],
    words: [
      { term: 'BTI', means: 'bias temperature instability: a threshold shift under gate bias and heat' },
      { term: 'NBTI', means: 'negative BTI: the form that affects PMOS transistors held on while hot' },
      { term: 'TDDB', means: 'time-dependent dielectric breakdown: the gate oxide failing after long stress' },
      { term: 'acceleration factor', means: 'how many times faster a part ages under stress than in use' },
      { term: 'HTOL', means: 'high-temperature operating life: a standard stress test, often 1,000 hours at 125 °C' },
      { term: '8D report', means: 'an eight-step problem-solving report widely used in the car industry' },
    ],
    homework: {
      deed: 'Make an Arrhenius table and a short failure-analysis report',
      how: '1) In a spreadsheet, compute the acceleration factor for a 125 °C stress against 55 °C use, for Ea = 0.5, 0.7 and 0.9 eV, and how many years 1,000 stress hours stand for in each. 2) Write two sentences on why the choice of Ea matters. 3) Write a one-page short-form 8D for today’s case: problem, containment, root cause (marked as suspected), corrective action and prevention. Save both files.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'semi301-13',
    title: 'Project Plan: Design Your Own Transistor',
    minutes: 13,
    goals: [
      'Turn a device spec into a plan with knobs, model and checks',
      'Find the hard limits a spec puts on the design before starting',
      'Write a prediction you can test against your own model',
    ],
    steps: [
      {
        say: 'Unit four is yours. One project, four sittings, done on your own computer and kept: you will design an NMOS transistor to a written spec.',
        board: {
          title: 'SEMI 301 · Lesson 13: Plan your design',
          lines: [
            'The project: an NMOS that meets a five-line spec',
            'Your tools: a spreadsheet and the formulas of this class',
            'Today: the spec, the knobs, the limits, the plan',
            'Then: build it, check it, finish and show it',
          ],
        },
      },
      { say: 'This is what device engineers do at the start of every node: a target sheet from the circuit people, a set of process knobs, and a model.' },
      { say: 'We use a long-channel device, a micron or more, so the square law from lesson two holds. Short-channel design needs TCAD; this needs a spreadsheet.' },
      {
        say: 'Here is your spec. Copy it exactly into your plan. Everything you do for four lessons answers to these five lines.',
        board: {
          title: 'The spec (NMOS, Vdd = 1.2 V)',
          lines: [
            'VT between 0.40 and 0.50 V',
            'Ion ≥ 200 µA at Vgs = Vds = 1.2 V',
            'Ioff ≤ 100 pA at Vgs = 0, Vds = 1.2 V',
            'Oxide field at Vdd ≤ 5 MV/cm',
            'Swing ≤ 90 mV/decade',
          ],
        },
      },
      {
        say: 'And here are your knobs: four things you may choose. Every other number is a constant of silicon or of this project.',
        board: {
          title: 'Your knobs and constants',
          lines: [
            'Knobs: tox, NA, gate work function φm, W/L',
            'φm allowed: 4.1 to 5.2 V (n-type to p-type metals)',
            'µn = 300 cm²/V·s (effective, assumed)',
            'kT/q = 0.0259 V, ni = 10¹⁰ cm⁻³, εox = 3.9 ε0, εSi = 11.7 ε0',
          ],
        },
      },
      { say: 'Before building anything, find the limits the spec forces on you. The oxide field line sets the thinnest oxide you may use.' },
      {
        solve: {
          title: 'The thinnest oxide allowed',
          prompt: 'The oxide field at Vdd must stay at or below 5 MV/cm (5 × 10⁶ V/cm). Take the field as Vdd ÷ tox with Vdd = 1.2 V. What is the smallest tox allowed, in nm?',
          answer: 2.4,
          tolerance: 0.02,
          unit: 'nm',
          hints: [
            'tox ≥ Vdd ÷ Emax = 1.2 ÷ (5 × 10⁶) cm.',
            'That is 2.4 × 10⁻⁷ cm. Convert to nm.',
          ],
          solution: 'tox ≥ 1.2 V ÷ 5 × 10⁶ V/cm = 2.4 × 10⁻⁷ cm = 2.4 nm.',
          after: 'So nothing under 2.4 nm. A round 3 nm leaves margin, and that is a good place to start.',
        },
      },
      {
        check: {
          ask: 'Which knob moves VT the most for the least side effect, as you saw in lesson five?',
          replies: [
            'The gate work function: it shifts VFB one-for-one',
            'W/L',
            'Mobility',
          ],
          right: 0,
          why: 'φm moves VFB, and so VT, volt for volt. W/L changes the current, not VT. Mobility is a constant of this project, not a knob.',
        },
      },
      { say: 'Now a starting point. Pick tox = 3 nm and NA = 2 × 10¹⁷ cm⁻³. Work out φF by hand, so you have a number to test your spreadsheet against.' },
      {
        solve: {
          title: 'φF for the starting doping',
          prompt: 'With NA = 2 × 10¹⁷ cm⁻³, ni = 10¹⁰ cm⁻³ and kT/q = 0.0259 V, find φF in volts. (ln 2 = 0.693, ln 10 = 2.303)',
          answer: 0.435,
          tolerance: 0.005,
          unit: 'V',
          hints: [
            'NA / ni = 2 × 10⁷. ln(2 × 10⁷) = ln 2 + 7 ln 10.',
            '0.693 + 16.12 = 16.81. Multiply by 0.0259.',
          ],
          solution: 'NA / ni = 2 × 10⁷. ln = 0.693 + 7 × 2.303 = 16.81. φF = 0.0259 × 16.81 = 0.435 V, so 2φF = 0.871 V.',
        },
      },
      { say: 'Good. Now one rough step further. An n-type gate near 4.1 V makes VFB about 4.1 − 5.05 = −0.95 V. Add 0.87 and a few tenths: VT lands far too low.' },
      { say: 'Write a prediction now, before the model can flatter you. For example: an n-type gate will give too low a VT; I will need a mid-gap metal.' },
      {
        say: 'Your plan is one page. It is the first thing a reviewer reads, and it keeps you honest when the numbers come in.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Goal and the spec, copied exactly',
            'Knobs and their allowed ranges',
            'Model: the formulas, with sources (lessons 1–4)',
            'Hand-check numbers and a written prediction',
            'File plan: inputs, calculations, results, log',
          ],
        },
      },
      { say: 'Keep inputs, calculations and results in separate areas of the sheet, with units in every heading. A reviewer must find the knobs in seconds.' },
      {
        check: {
          ask: 'Why write the prediction before building the model?',
          replies: [
            'It is a rule with no real purpose',
            'So the model cannot quietly shape what you expected, and a surprise is noticed',
            'Because the model will be wrong anyway',
          ],
          right: 1,
          why: 'A prediction written first is a test. If the model disagrees, either your thinking or the sheet has a mistake, and you go and find it.',
        },
      },
      {
        note: {
          prompt: 'Write your project goal in one sentence and your prediction for the gate metal you will need.',
          example: 'Goal: design a long-channel NMOS that meets the five-line spec at 1.2 V. Prediction: with 3 nm oxide and 2 × 10¹⁷ doping, an n-type gate gives VT near 0.1 V, so I will need φm near 4.4 V.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you build the model. Bring your plan; the spreadsheet starts from it.' },
    ],
    recap: [
      'The project: design a long-channel NMOS to a five-line spec, with tox, NA, φm and W/L as knobs.',
      'Find the hard limits first: the oxide-field line forces tox ≥ 2.4 nm.',
      'Hand-compute a few numbers, such as φF = 0.435 V, to test your sheet against.',
      'Write the prediction before the model, and plan the sheet as inputs, calculations, results and a log.',
    ],
    words: [
      { term: 'spec', means: 'the written targets a design must meet, with limits' },
      { term: 'design knob', means: 'a quantity the designer may choose, such as oxide thickness or doping' },
      { term: 'oxide field', means: 'the electric field across the gate oxide, roughly the voltage over its thickness' },
      { term: 'hand check', means: 'a number worked by hand to test a spreadsheet or program against' },
    ],
    homework: {
      deed: 'Write your one-page device plan and set up the spreadsheet',
      how: '1) On one page, write the goal, the five-line spec, the four knobs with their ranges and the constants. 2) Write the formulas you will use (φF, Cox, VFB, VT, Wd, swing, Ion and Ioff), each with the lesson it came from. 3) Write your hand-check numbers: tox ≥ 2.4 nm and φF = 0.435 V at NA = 2 × 10¹⁷. 4) Write your prediction. 5) Start a spreadsheet with three labeled areas, Inputs, Calculations and Results, plus a Log tab. Save both.',
      link: 'https://nanohub.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'semi301-14',
    title: 'Project Build: The Device Model in a Spreadsheet',
    minutes: 14,
    goals: [
      'Build a working MOSFET model from your knobs to your results',
      'Plot the transfer curve on a log scale',
      'Read your design against the spec, line by line',
    ],
    steps: [
      {
        say: 'Today you build. By the end of this sitting your sheet turns four knobs into a VT, a drive, a leakage and a curve.',
        board: {
          title: 'SEMI 301 · Lesson 14: Build the model',
          lines: [
            'Inputs: tox, NA, φm, W/L',
            'Calculations: φF, Cox, VFB, VT, Wd, S',
            'Results: Ion, Ioff, field, and a pass/fail column',
            'A transfer curve on a log scale',
          ],
        },
      },
      { say: 'Build it in the order of the physics. Each cell should use only cells above it. Then a mistake can be traced back one step at a time.' },
      {
        say: 'These are the calculation rows. Every one is a formula you have used already in this class.',
        board: {
          title: 'The calculation rows',
          lines: [
            'φF = 0.0259 ln(NA/ni);  Cox = εox / tox',
            'VFB = φm − (4.05 + 0.56 + φF)',
            'VT = VFB + 2φF + √(2qεSi NA 2φF) / Cox',
            'Wd = √(2εSi 2φF / qNA);  S = 59.6 (1 + (εSi/Wd)/Cox)',
          ],
        },
      },
      { say: 'Use φm = 4.40 V for a first run, with tox = 3 nm and NA = 2 × 10¹⁷. That makes VFB = 4.40 − (4.61 + 0.435) = −0.645 V.' },
      {
        solve: {
          title: 'VT of the first design',
          prompt: 'First design: VFB = −0.645 V, 2φF = 0.871 V, and the depletion term √(2qεSi NA 2φF)/Cox = 0.209 V. What is VT, in volts?',
          answer: 0.435,
          tolerance: 0.005,
          unit: 'V',
          hints: [
            'VT is the sum of the three terms.',
            '−0.645 + 0.871 + 0.209.',
          ],
          solution: 'VT = −0.645 + 0.871 + 0.209 = 0.435 V. Inside the 0.40 to 0.50 V window, near its middle.',
          after: 'If your sheet shows 0.435 V too, the first half of your model is right.',
        },
      },
      { say: 'Now the results rows. The drive uses the square law at full gate and drain voltage. The leakage uses the swing.' },
      {
        say: 'For leakage, define VT by the constant-current method: ID = 100 nA × W/L at Vgs = VT. Below that, every swing of gate voltage cuts it by ten.',
        board: {
          title: 'The results rows',
          lines: [
            'µnCox = 300 × Cox   (A/V²)',
            'Ion = ½ µnCox (W/L)(Vdd − VT)²',
            'Ioff = 100 nA × (W/L) × 10^(−VT / S)',
            'Field = Vdd / tox  (V/cm)',
            'Pass/fail: =IF(value meets limit, "PASS", "FAIL")',
          ],
        },
      },
      {
        solve: {
          title: 'Drive current',
          prompt: 'With tox = 3 nm, µnCox = 345 µA/V². Take VT = 0.43 V, W/L = 3 and Vdd = 1.2 V. What is Ion in µA?',
          answer: 307,
          tolerance: 3,
          unit: 'µA',
          hints: [
            'Vdd − VT = 0.77 V. Square it: 0.593.',
            'Ion = 0.5 × 345 × 3 × 0.593 µA.',
          ],
          solution: 'Vov = 1.2 − 0.43 = 0.77 V; Vov² = 0.593 V². Ion = 0.5 × 345 × 3 × 0.593 = 307 µA. That passes the 200 µA line with room.',
          after: 'With W/L = 2 you would get about 205 µA: a pass by a hair. W/L = 3 gives margin.',
        },
      },
      {
        check: {
          ask: 'Your sheet shows Ion = 0.000307. What should the heading next to it say?',
          replies: [
            'Nothing: the number speaks for itself',
            'mA',
            'A (amperes): 0.000307 A is 307 µA',
          ],
          right: 2,
          why: 'A spreadsheet in SI units gives amperes. 0.000307 A = 307 µA. Without a unit in the heading, a reader cannot tell 307 µA from 0.3 mA from nonsense.',
        },
      },
      {
        say: 'Now the curve. Make a column of Vgs from 0 to 1.2 V in 0.05 V steps, and one formula that picks the right law for each row.',
        board: {
          title: 'The transfer curve column',
          lines: [
            'Vgs: 0, 0.05, 0.10 … 1.20 V',
            'Below VT: 100 nA × (W/L) × 10^((Vgs − VT) / S)',
            'Above VT: ½ µnCox (W/L)(Vgs − VT)²',
            '=IF(Vgs < VT, subthreshold, square law)',
          ],
        },
      },
      { say: 'Plot ID against Vgs with a logarithmic y-axis. Below VT you should see a straight line; its slope is your swing.' },
      { say: 'Expect a small kink near VT. A hand model joins two formulas there, and real devices blend smoothly. Compact models like BSIM do that blending.' },
      {
        check: {
          ask: 'On your log plot, the subthreshold part is a straight line that rises one decade every 67 mV. What does that tell you?',
          replies: [
            'Your swing is 67 mV/decade, inside the 90 mV limit',
            'The device is broken',
            'Your VT is 67 mV',
          ],
          right: 0,
          why: 'The swing is the gate voltage per decade of current below threshold. 67 mV/decade meets the ≤ 90 line, and matches 59.6 × (1 + Cd/Cox) with Cd/Cox ≈ 0.12.',
        },
      },
      { say: 'Check the ends of the curve too. At Vgs = 0 it must equal your Ioff cell, and at 1.2 V your Ion cell. Two cells, one truth.' },
      { say: 'Fill the pass/fail column. Do not change a knob yet. Today you record what the first design does. Tomorrow you check and improve it.' },
      {
        explain: {
          ask: 'In your own words: how does each of your four knobs move VT, Ion and Ioff?',
          look: ['work function', 'oxide', 'doping', 'W/L', 'leakage'],
          model: 'A higher φm raises VT one-for-one, lowering both Ion and Ioff. A thicker oxide raises the depletion term of VT and lowers µCox, so Ion falls. Heavier doping raises VT and worsens the swing a little. W/L scales Ion and Ioff together, leaving VT alone.',
        },
      },
      { pause: PAUSE },
      { say: 'Save the sheet with a version in its name, device-v1. Next time we check it hard, and make it better.' },
    ],
    recap: [
      'Build in the order of the physics: φF, Cox, VFB, VT, Wd, S, then Ion, Ioff and the field.',
      'The first design (3 nm, 2 × 10¹⁷, φm = 4.40 V, W/L = 3) gives VT ≈ 0.435 V and Ion ≈ 300 µA.',
      'Plot ID–Vgs on a log axis: the straight subthreshold line’s slope is the swing.',
      'Put units in every heading and a pass/fail cell beside every spec line.',
    ],
    words: [
      { term: 'transfer curve', means: 'drain current plotted against gate voltage at a fixed drain voltage' },
      { term: 'logarithmic axis', means: 'an axis where each step is a tenfold change, used for currents spanning many decades' },
      { term: 'compact model', means: 'a set of equations, such as BSIM, that describes a transistor smoothly for circuit simulation' },
      { term: 'version', means: 'a saved, named state of a file, so changes can be traced and undone' },
    ],
    homework: {
      deed: 'Build your device model and plot its transfer curve',
      how: '1) In your spreadsheet, fill the Inputs (tox = 3 nm, NA = 2 × 10¹⁷ cm⁻³, φm = 4.40 V, W/L = 3) and build every calculation row from the board, with units in each heading. 2) Confirm the hand checks: φF = 0.435 V and VT ≈ 0.435 V. 3) Add Ion, Ioff, the oxide field, the swing and a pass/fail cell for each spec line. 4) Make the Vgs column from 0 to 1.2 V and chart ID on a log axis. 5) Save as device-v1 and note the results in your Log tab.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'semi301-15',
    title: 'Project Check: Test Your Design and Improve It',
    minutes: 14,
    goals: [
      'Check your model by hand, against silicon and across corners',
      'Explain why measured devices differ from a simple model',
      'Re-center the design so every corner meets the spec',
    ],
    steps: [
      {
        say: 'Your sheet works and your first design passes, at typical. Today we try hard to break it. A design that survives that is one you can stand behind.',
        board: {
          title: 'SEMI 301 · Lesson 15: Check and improve',
          lines: [
            'Hand-check a cell you have not checked yet',
            'Compare the model with a real device',
            'Corners: does every one pass?',
            'Improve, then log what changed and why',
          ],
        },
      },
      { say: 'First a hand check of a cell you have not tested: the leakage. It is the easiest one to get wrong by a power of ten.' },
      {
        solve: {
          title: 'Hand-check the leakage',
          prompt: 'Design: VT = 0.43 V, S = 67 mV/decade, W/L = 3. Using Ioff = 100 nA × (W/L) × 10^(−VT/S), what is Ioff in pA?',
          answer: 0.115,
          tolerance: 0.005,
          unit: 'pA',
          hints: [
            'VT/S = 430 ÷ 67 = 6.42 decades. 10^(−6.42) = 3.8 × 10⁻⁷.',
            '100 nA × 3 = 300 nA = 3 × 10⁻⁷ A. Multiply by 3.8 × 10⁻⁷ and convert to pA (10⁻¹² A).',
          ],
          solution: 'VT/S = 6.42 decades, and 10^(−6.42) = 3.82 × 10⁻⁷. Ioff = 3 × 10⁻⁷ A × 3.82 × 10⁻⁷ = 1.15 × 10⁻¹³ A = 0.115 pA.',
          after: 'Far below the 100 pA limit. A long-channel device with no DIBL leaks very little; short ones are another story.',
        },
      },
      {
        check: {
          ask: 'A classmate tried an n-type gate, φm = 4.10 V, with the same oxide and doping. Their VT is 0.13 V. Which spec line fails hardest?',
          replies: [
            'Ion',
            'Ioff: about 3 nA, thirty times over the 100 pA limit',
            'The oxide field',
          ],
          right: 1,
          why: 'VT falls by 0.30 V, about 4.5 decades at 67 mV each, so leakage rises from 0.09 pA to near 3 nA. Ion rises; the field is unchanged. Your prediction from lesson 13.',
        },
      },
      { say: 'Next, the truth test. A model is only a model until it meets silicon. Jun-ho has a long-channel test device built close to your design.' },
      {
        lab: {
          title: 'Model against silicon',
          at: 2,
          intro: 'Come to the probe station. This test NMOS has a 3 nm oxide, about 2 × 10¹⁷ doping and W/L = 3. Your model says VT 0.435 V and Ion 304 µA.',
          steps: [
            {
              do: 'Measure VT by constant current',
              see: 'VT reads 0.420 V, 15 mV below your model.',
            },
            {
              do: 'Explain the VT gap',
              ask: 'Fixed positive charge in the oxide is a common cause. Which way does it move VFB and VT?',
              replies: [
                'Down: ΔVFB = −Qox/Cox, so VT falls',
                'Up',
                'It does not affect VT',
              ],
              right: 0,
              why: 'Positive oxide charge helps the gate attract electrons, so less gate voltage is needed. About 10¹¹ charges per cm² explain 15 mV at this Cox.',
            },
            {
              do: 'Measure Ion at 1.2 V',
              see: 'Ion reads 255 µA, about 16 percent below the model’s 304 µA. The swing reads 72 mV/decade, against 67 in the model.',
            },
            {
              do: 'Explain the drive gap',
              ask: 'Why does the real device carry less current than the square law with a fixed mobility?',
              replies: [
                'The tester is miscalibrated',
                'Mobility drops at high gate field, and source and drain resistance steal voltage',
                'The oxide is thinner than drawn',
              ],
              right: 1,
              why: 'A strong vertical field pushes electrons against the rough oxide interface and slows them, and series resistance eats some of Vds. A thinner oxide would raise the current.',
            },
          ],
          record: 'List each gap between model and silicon, its size, and the physical reason you gave.',
          after: 'Every gap has a physical reason. Writing them down is what makes your model honest.',
        },
      },
      {
        say: 'The swing gap has a reason too: traps at the oxide interface add capacitance, just like Cd, and loosen the gate’s grip a little.',
        board: {
          title: 'Model against silicon',
          lines: [
            'VT: 0.435 model, 0.420 measured. Oxide charge',
            'Ion: 304 µA model, 255 µA measured. Mobility, resistance',
            'S: 67 model, 72 mV/decade measured. Interface traps',
          ],
        },
      },
      { say: 'This is calibration in miniature, as in lesson eleven. You do not force the model to match. You name each gap and decide what to carry forward.' },
      {
        say: 'Now corners. No fab hits every knob exactly. Vary each one by its tolerance, all in the worst direction together, and recompute.',
        board: {
          title: 'Corners for your design (example tolerances)',
          lines: [
            'tox ± 5%;  NA ± 10%;  φm ± 20 mV',
            'High-VT corner: thick oxide, heavy doping, high φm',
            'Low-VT corner: the opposite of each',
            'First design: VT 0.390 to 0.479 V. Low corner FAILS',
          ],
        },
      },
      {
        solve: {
          title: 'Sensitivity to the oxide',
          prompt: 'In your design the depletion term of VT is 0.209 V at tox = 3.0 nm. It scales in proportion to tox. If the oxide comes out 3.3 nm, by how many mV does VT rise?',
          answer: 21,
          tolerance: 1,
          unit: 'mV',
          hints: [
            '3.3 ÷ 3.0 = 1.10, so the term becomes 0.209 × 1.10.',
            '0.230 − 0.209 V. Convert to mV.',
          ],
          solution: 'New term = 0.209 × 3.3/3.0 = 0.230 V. ΔVT = 0.230 − 0.209 = 0.021 V = 21 mV.',
          after: 'Oxide is a strong knob. Fabs hold gate oxide to a few percent for exactly this reason.',
        },
      },
      { say: 'Run the corners in your sheet: copy the inputs into two extra columns, one for each corner, so all three cases sit side by side.' },
      { say: 'The fix is to center. Your typical VT sits at 0.435, off the middle of the window. Raise φm by 15 mV, to 4.415 V, and VT moves to 0.450.' },
      {
        say: 'Rerun the corners after the change. This is what the improved design does in my run of the same sheet.',
        board: {
          title: 'Improved design: φm = 4.415 V',
          lines: [
            'Typical: VT 0.449 V, Ion 292 µA, Ioff 0.06 pA',
            'Corners: VT 0.405 to 0.494 V. PASS',
            'Slow corner Ion 246 µA. PASS',
            'Silicon ran 16% low on Ion: still ~206 µA, tight',
          ],
        },
      },
      { say: 'That last line matters. With silicon’s lower drive, the slow corner is just above 200 µA. Widening to W/L = 3.5 buys back about 17 percent.' },
      {
        check: {
          ask: 'Why change φm rather than doping to center VT?',
          replies: [
            'Doping cannot change VT',
            'φm shifts VT one-for-one without changing the swing or the depletion depth',
            'φm is cheaper to buy',
          ],
          right: 1,
          why: 'The gate metal moves VFB directly. Doping would also move Wd and the swing, and change the corners in more than one way. Use the cleanest knob.',
        },
      },
      { say: 'Log it all: version device-v2, what changed, the reason, and every result before and after. Keep v1. A reviewer may ask why you moved.' },
      {
        note: {
          prompt: 'Write your change log entry: what you checked, what failed, what you changed, and the results before and after.',
          example: 'v2: Corners with tox ±5%, NA ±10%, φm ±20 mV put VT at 0.390 V low, failing. Raised φm from 4.400 to 4.415 V; corners now 0.405 to 0.494 V. Silicon ran 16% low on Ion, so W/L went from 3 to 3.5 for margin.',
        },
      },
      { pause: PAUSE },
      { say: 'You tested your design three ways and made it better. Next time, the last step: finish it, show it and know where it leads.' },
    ],
    recap: [
      'Hand-check the cell most likely to be off by a power of ten; here Ioff ≈ 0.1 pA.',
      'Silicon differs from a simple model: oxide charge shifts VT, field-dependent mobility and series resistance cut Ion, traps widen S.',
      'Corners: push every knob to its worst together. A design must pass all of them, not just typical.',
      'Center with the cleanest knob, here φm, and log each version with its reason and its results.',
    ],
    words: [
      { term: 'corner analysis', means: 'recomputing a design with every input at its worst tolerance together' },
      { term: 'centering', means: 'moving a design’s typical value to the middle of its spec window' },
      { term: 'mobility degradation', means: 'the drop in carrier mobility under a strong vertical gate field' },
      { term: 'series resistance', means: 'the resistance of the source, drain and contacts, which steals some of the applied voltage' },
      { term: 'interface traps', means: 'electron states at the oxide–silicon boundary that widen the subthreshold swing' },
    ],
    homework: {
      deed: 'Run your design’s corners, fix what fails and log version 2',
      how: '1) Copy your sheet to device-v2. 2) Hand-check Ioff and write it in your Log. 3) Make a corners table: tox ± 5%, NA ± 10% and φm ± 20 mV, with a high-VT and a low-VT case. 4) Find what fails and change one knob at a time until every corner passes every spec line; record each try. 5) Apply a 16 percent cut to Ion at the slow corner, as the silicon showed, and check it still passes. Save v1 and v2 and the log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'semi301-16',
    title: 'Project Finish: Your Design Report and What Next',
    minutes: 14,
    goals: [
      'Write a one-page device design report a reviewer can check',
      'Describe the project in a résumé line and a 60-second story',
      'Choose what to learn next in device and chip design',
    ],
    steps: [
      {
        say: 'Last lesson. You have a model, a design and a log. Today you turn them into a report you can show, and you decide where to go next.',
        board: {
          title: 'SEMI 301 · Lesson 16: Finish and show',
          lines: [
            'The one-page design report',
            'Your résumé line',
            'The 60-second story',
            'What to learn next',
          ],
        },
      },
      { say: 'A design report answers one question first: does the design meet the spec? Put the answer at the top, then the evidence.' },
      {
        say: 'Here is the shape. One page, with a table and one chart. Anyone in a device group would recognize it.',
        board: {
          title: 'The one-page design report',
          lines: [
            'Summary: what you designed and whether it meets spec',
            'Spec table: each line, typical, worst corner, PASS/FAIL',
            'Design: tox, NA, φm, W/L, and why',
            'Checks: hand checks, silicon gaps, corners',
            'Limits of the model, and next steps',
          ],
        },
      },
      { say: 'The chart is your transfer curve on a log axis, with VT, Ion and Ioff marked. Label both axes with units, and give the chart a title.' },
      { say: 'The limits section is not a weakness. Say it plainly: a long-channel hand model, with no DIBL, quantum effects or velocity saturation.' },
      {
        check: {
          ask: 'Which sentence belongs at the top of your report?',
          replies: [
            'This report describes the work done on a transistor project over four weeks',
            'Transistors are the most manufactured device in history',
            'Our NMOS (3 nm oxide, φm 4.415 V, W/L 3.5) meets all five spec lines at every corner',
          ],
          right: 2,
          why: 'The summary gives the result and the key choices in one line. A reviewer who reads only that line still knows what you did and whether it worked.',
        },
      },
      {
        say: 'Now the résumé line. Start with a strong past-tense verb, say what and with which tools, give a number, end with the result.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: Designed, Modeled, Analyzed',
            'Say what, and with which tools',
            'Include a number: a spec, a VT, a margin',
            'Be honest: it is a spreadsheet model',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet (one or two sentences) for your transistor design project. Start with a past-tense verb, name the transistor or MOSFET, include a number and say what the design achieved.',
          starter: 'Responsible for working on a transistor project.',
          tests: [
            { name: 'Between 18 and 45 words', words: [18, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with a past-tense verb ending in -ed', uses: '^\\s*[A-Z][a-z]+ed\\b' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names the transistor, MOSFET or NMOS', uses: '\\b(transistors?|MOSFETs?|NMOS)\\b', flags: 'i' },
            { name: 'Says it was a model or simulation', uses: '\\b(model|modeled|spreadsheet|simulat\\w*)\\b', flags: 'i' },
            { name: 'Avoids weak openers', lacks: 'responsible for|worked on|helped with', flags: 'i' },
          ],
          hints: [
            'Open with a verb like “Designed” or “Modeled”, never “Responsible for”.',
            'Add a number: your VT, your Ion, or the five spec lines.',
            'Say it was a spreadsheet model, and end with the result, for example that it met spec at every corner.',
          ],
          solution: 'Designed a long-channel NMOS transistor in a spreadsheet device model, choosing oxide, doping and gate metal to center a 0.45 V threshold, and met all 5 spec lines at every process corner.',
          review: 'A good bullet opens with a past-tense verb, names the device and the tool, gives a real number, says honestly that it was a model, and ends with the result. It must be true of the student’s own project.',
          after: 'Every word of that line is something you can explain in an interview, which is the whole point.',
        },
      },
      { say: 'Call it what it is: a spreadsheet model, not a fabricated chip. Interviewers respect a clear, honest scope far more than a puffed-up one.' },
      {
        say: 'In an interview, tell it as a short story: situation, task, action, result. Sixty seconds, and end on what you learned.',
        board: {
          title: 'The 60-second story',
          lines: [
            'Situation: a five-line spec for a 1.2 V NMOS',
            'Task: choose oxide, doping, gate metal and size',
            'Action: built a model, checked it, ran corners',
            'Result: centered VT; passed every corner',
            'Learned: typical is not enough; corners decide',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks: would your design work in a real 1.2 V process? What is the best answer?',
          replies: [
            'Not as is: it is a hand model, silicon ran 16% low, so I would calibrate and use TCAD',
            'Yes, certainly',
            'I do not know',
          ],
          right: 0,
          why: 'It shows you know the model’s limits, the gap you measured and the next tool to use. That is how a working engineer answers.',
        },
      },
      { say: 'Name your files so a stranger can tell what they are: semi301-nmos-design-report.pdf, not final3. Leave your address and phone off the page.' },
      { say: 'Now, what next. The class after this one in this room is SEMI 302, VLSI: you will build logic gates from the transistors you now understand.' },
      {
        say: 'Read the board. These are standard texts found in university libraries, and free tools you can use from home.',
        board: {
          title: 'What to learn next',
          lines: [
            'SEMI 302: CMOS logic, layout and the design flow',
            'Taur & Ning, Fundamentals of Modern VLSI Devices',
            'Sze, Physics of Semiconductor Devices',
            'nanoHUB: free MOSFET and FinFET simulators',
            'ngspice and the open SKY130 PDK: real circuits, free',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: what did your project teach you about designing a transistor that a single formula could not?',
          look: ['spec', 'corner', 'silicon', 'center', 'trade-off'],
          model: 'One formula gives one typical number. A real design must meet every spec line at every corner, and real silicon differs from the model. So I learned to check against data, push the knobs to their worst, and center the design with the cleanest knob.',
        },
      },
      { pause: PAUSE },
      { say: 'You started this class with a capacitor. You end it with a transistor you designed yourself. Take the final test when you are ready.' },
    ],
    recap: [
      'A design report leads with whether the design meets spec, then a spec table, the choices, the checks and the limits.',
      'A résumé line: past-tense verb, what and with which tools, a number, the result, and an honest scope.',
      'Tell it in 60 seconds: situation, task, action, result, and what you learned.',
      'Next: SEMI 302, a device text such as Taur & Ning or Sze, and free tools on nanoHUB and in the SKY130 PDK.',
    ],
    words: [
      { term: 'design report', means: 'a short document that shows a design, its checks and whether it meets spec' },
      { term: 'spec table', means: 'a table of each requirement with its typical and worst-case result and a pass or fail' },
      { term: 'scope', means: 'what a piece of work does and does not cover' },
      { term: 'portfolio', means: 'a set of your work that you show to employers or schools' },
    ],
    homework: {
      deed: 'Finish your one-page design report and your résumé line',
      how: '1) Write the one-page report: a one-line summary, the spec table (typical, worst corner, pass or fail), your design choices and why, your checks (hand, silicon gaps, corners), the model’s limits and next steps. 2) Add the log-scale transfer curve, labeled with units. 3) Export it as a PDF with a clear name, and leave your address and phone off it. 4) Write your résumé line and a 60-second story, and say the story aloud once. 5) Show the report to one real person and note one question they asked.',
      link: 'https://nanohub.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'The gate voltage of an NMOS capacitor on a p-type body sweeps from strongly negative to strongly positive. In what order does the surface pass through its regimes?',
    replies: [
      'Inversion, depletion, accumulation',
      'Depletion, accumulation, inversion',
      'Accumulation, inversion, depletion',
      'Accumulation, depletion, inversion',
    ],
    right: 3,
    why: 'A negative gate attracts holes (accumulation). A small positive gate pushes them away (depletion). A large positive gate pulls electrons in (inversion).',
  },
  {
    ask: 'The oxide of a MOS capacitor is thinned from 4 nm to 1 nm, same material. What happens to Cox?',
    replies: ['It doubles', 'It quadruples', 'It halves', 'It is unchanged'],
    right: 1,
    why: 'Cox = εox / tox. A thickness four times smaller gives a capacitance per area four times larger.',
  },
  {
    ask: 'An NMOS in saturation has Vgs = 0.8 V, VT = 0.4 V and µnCox(W/L) = 2 mA/V². What is ID?',
    replies: ['160 µA', '320 µA', '640 µA', '80 µA'],
    right: 0,
    why: 'ID = ½ × 2 mA/V² × (0.4 V)² = 1 mA/V² × 0.16 V² = 0.16 mA = 160 µA.',
  },
  {
    ask: 'What marks the move from triode to saturation in an NMOS transistor?',
    replies: [
      'Vgs falls below VT',
      'Gate current begins to flow',
      'Vds reaches Vgs − VT and the channel pinches off at the drain',
      'The body voltage changes sign',
    ],
    right: 2,
    why: 'When Vds reaches the overdrive Vgs − VT, the channel at the drain end vanishes (pinch-off), and the current levels off as saturation.',
  },
  {
    ask: 'A transistor’s subthreshold swing is 75 mV/decade. Its threshold is lowered by 150 mV. By what factor does the off current rise?',
    replies: ['10', '100', '1,000', '2'],
    right: 1,
    why: '150 mV ÷ 75 mV/dec = 2 decades, so the off current rises 10² = 100 times.',
  },
  {
    ask: 'Which effect is DIBL?',
    replies: [
      'The gate oxide breaks down under high field',
      'Current falls as the drain voltage rises',
      'The source resistance rises as the device shrinks',
      'The threshold voltage falls as the drain voltage rises',
    ],
    right: 3,
    why: 'Drain-induced barrier lowering: a higher drain voltage lowers the source barrier, so VT drops. It measures how much the drain competes with the gate.',
  },
  {
    ask: 'A gate dielectric is 2.0 nm of hafnium oxide with k = 19.5. What is its equivalent oxide thickness?',
    replies: ['0.4 nm', '2.0 nm', '7.8 nm', '19.5 nm'],
    right: 0,
    why: 'EOT = t × 3.9 ÷ k = 2.0 × 3.9 ÷ 19.5 = 0.4 nm. It acts like a very thin oxide but leaks far less.',
  },
  {
    ask: 'Why does a FinFET control a short channel better than a planar transistor?',
    replies: [
      'Fins are cheaper to make',
      'Its gate oxide is always thicker',
      'The gate wraps three sides of the channel, so the drain has less influence',
      'Fins have no leakage at all',
    ],
    right: 2,
    why: 'Covering more sides of the channel with the gate improves electrostatic control, which reduces DIBL and gives a sharper turn-off at short lengths.',
  },
  {
    ask: 'A FinFET has 3 fins, each 40 nm tall and 8 nm wide. What is its total effective width, using Weff = 2 Hfin + Wfin per fin?',
    replies: ['120 nm', '168 nm', '88 nm', '264 nm'],
    right: 3,
    why: 'One fin: 2 × 40 + 8 = 88 nm. Three fins: 3 × 88 = 264 nm.',
  },
  {
    ask: 'A device simulator solves a set of equations on a mesh. Which set?',
    replies: [
      'Poisson’s equation with electron and hole continuity (drift and diffusion)',
      'Ohm’s law at each corner of the mesh',
      'Newton’s laws for each silicon atom',
      'Only the mass-action law, n × p = ni²',
    ],
    right: 0,
    why: 'TCAD solves Poisson’s equation for the potential together with the drift-diffusion current and continuity equations for electrons and holes, cell by cell.',
  },
  {
    ask: 'A test capacitor of area 10⁻⁴ cm² reads 138 pF in accumulation. With εox = 3.45 × 10⁻¹³ F/cm, what is the oxide thickness?',
    replies: ['25 nm', '2.5 nm', '0.25 nm', '1.38 nm'],
    right: 1,
    why: 'Cox = 138 pF ÷ 10⁻⁴ cm² = 1.38 × 10⁻⁶ F/cm². tox = εox ÷ Cox = 2.5 × 10⁻⁷ cm = 2.5 nm.',
  },
  {
    ask: 'A low-Vds sweep at Vds = 50 mV gives a max-gm tangent that meets zero current at Vgs = 0.475 V. What is VT by the linear-extrapolation method?',
    replies: ['0.500 V', '0.475 V', '0.450 V', '0.425 V'],
    right: 2,
    why: 'The tangent meets zero at VT + Vds/2. Subtracting 25 mV gives VT = 0.450 V.',
  },
  {
    ask: 'VT is 0.40 V at Vds = 0.05 V and 0.33 V at Vds = 0.75 V. The swing is 70 mV/decade. How much more does the device leak at the high drain voltage?',
    replies: ['About 2 times', 'About 100 times', 'No more', 'About 10 times'],
    right: 3,
    why: 'DIBL lowers VT by 70 mV. At 70 mV per decade that is one decade, so the off current is about ten times higher.',
  },
  {
    ask: 'At 1.0 mA per µm of effective width, one fin (50 nm tall, 6 nm wide) gives 106 µA. How many fins does a 500 µA target need?',
    replies: ['5', '4', '6', '3'],
    right: 0,
    why: '500 ÷ 106 = 4.7. Width comes in whole fins, and you round up to meet the target: 5 fins give 530 µA.',
  },
  {
    ask: 'NMOS VT across a lot has a mean of 0.415 V and a standard deviation of 0.010 V. The limits are 0.36 and 0.44 V. What is Cpk, and what does it say?',
    replies: [
      '2.67: a very capable process',
      '1.33: just capable',
      '0.83: too close to the upper limit, so action is needed',
      '1.83: comfortable on both sides',
    ],
    right: 2,
    why: 'Cpk = min(0.44 − 0.415, 0.415 − 0.36) ÷ (3 × 0.010) = 0.025 ÷ 0.030 = 0.83. Under 1 means the spread reaches past a limit.',
  },
  {
    ask: 'An always-on block in a smartwatch chip runs at a slow clock all day. Which threshold flavor suits it best?',
    replies: [
      'Ultra-low VT, for the most speed',
      'High VT, because idle leakage dominates and speed is not needed',
      'Low VT, because it switches with less energy',
      'Whichever the PDK lists first',
    ],
    right: 1,
    why: 'A block that is mostly idle spends its energy on leakage. High-VT devices leak far less, and their lower speed is fine at a slow clock.',
  },
  {
    ask: 'A designer needs the worst-case leakage of a block from the PDK. Which corner and temperature should be checked?',
    replies: [
      'SS corner at room temperature',
      'TT corner at 25 °C',
      'SF corner at low temperature',
      'FF corner at high temperature',
    ],
    right: 3,
    why: 'Fast-corner devices have the lowest thresholds, and leakage climbs steeply with heat. FF at high temperature gives the most leakage.',
  },
  {
    ask: 'While calibrating TCAD, a colleague sets mobility far above what silicon can reach to make one curve fit. What is wrong with this?',
    replies: [
      'The parameter is unphysical, so the model will predict new designs badly',
      'Nothing, if the fit error is low',
      'It only makes the run slower',
      'Mobility does not affect the drain current',
    ],
    right: 0,
    why: 'Calibration is for prediction. Forcing a fit with impossible values hides the real cause, and the model fails on the next design. That is overfitting.',
  },
  {
    ask: 'A PMOS held on at high temperature slowly gains threshold voltage, and part of the shift recovers when the stress stops. Which mechanism is this?',
    replies: [
      'Electromigration',
      'NBTI, negative bias temperature instability',
      'Time-dependent dielectric breakdown',
      'Channel-length modulation',
    ],
    right: 1,
    why: 'NBTI shifts a PMOS threshold under negative gate bias and heat, grows as a power of time, and partly recovers. It is a leading cause of circuit slowdown.',
  },
  {
    ask: 'Your device design passes every spec line at typical, but at the low-VT corner (thin oxide, light doping, low φm) VT falls below its limit. What is the best fix?',
    replies: [
      'Report typical only, since it passes',
      'Make W/L larger',
      'Center the design by raising φm, then rerun every corner',
      'Lower the supply voltage',
    ],
    right: 2,
    why: 'A design must pass at every corner. Raising the gate work function shifts VT up one-for-one and centers it in its window; then all corners are checked again.',
  },
];
