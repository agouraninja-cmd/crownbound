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
];
