// ME 302 — Heat Transfer. Professor Aylin Demirtas, the Machine Shop (the
// Foundry, Coppercrown). Conduction and thermal resistance, convection,
// radiation, fins and heat exchangers. Its stations: 0 the demonstration table,
// 1 the lathe (Hollis), 2 the test bench (Priyanka). The shape of a lesson is
// in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'me302-1',
    title: 'Conduction and Thermal Resistance',
    minutes: 13,
    goals: [
      'Use Fourier’s law to find the heat flow through a flat wall',
      'Add thermal resistances in series for a layered wall',
      'Explain why insulation works and why metal feels cold',
    ],
    steps: [
      {
        say: 'Welcome back to the Machine Shop. Thermodynamics told you how much heat a process needs. This class asks how fast that heat can actually move.',
        board: {
          title: 'ME 302 · Lesson 1: Conduction',
          lines: [
            'Three ways heat moves: conduction, convection, radiation',
            'Fourier’s law for a flat wall',
            'Thermal resistance, like a resistor',
            'Layers in series, and why insulation works',
          ],
        },
      },
      { say: 'Heat always flows from hot to cold. It moves three ways: through a solid by conduction, in a moving fluid by convection, and as light by radiation.' },
      { say: 'Today is conduction. Atoms in the hot region vibrate harder and jostle their neighbors, and the energy passes along. No material moves, only energy.' },
      {
        say: 'Fourier’s law says the heat flow is proportional to the area and the temperature difference, and inversely proportional to the thickness.',
        board: {
          title: 'Fourier’s law (flat wall)',
          lines: [
            'Q = k A ΔT / L',
            'Q: heat flow, W   A: area, m²   L: thickness, m',
            'ΔT: temperature difference across the wall, K',
            'k: thermal conductivity, W/(m·K), a material property',
          ],
        },
      },
      {
        say: 'Conductivity k tells you how readily a material conducts. Values span a huge range. Copper is a great conductor. Still air is a great insulator.',
        board: {
          title: 'Typical k, W/(m·K)',
          lines: [
            'Copper ≈ 400      Aluminum ≈ 200',
            'Steel ≈ 45        Glass ≈ 1',
            'Brick ≈ 0.7       Wood ≈ 0.15',
            'Fiberglass ≈ 0.04     Still air ≈ 0.026',
          ],
        },
      },
      {
        check: {
          ask: 'A wall’s thickness doubles and everything else stays the same. What happens to the heat flow?',
          replies: ['It doubles', 'It halves', 'It quadruples', 'It stays the same'],
          right: 1,
          why: 'Q = kAΔT/L, so heat flow is inversely proportional to thickness. Twice as thick means half the heat.',
        },
      },
      {
        say: 'There is a neater way to think of it. Write the law as ΔT = Q × R. It looks like Ohm’s law: temperature is voltage, heat flow is current.',
        board: {
          title: 'Thermal resistance',
          lines: [
            'R = L / (k A)         units: K/W',
            'ΔT = Q · R            like V = I · R',
            'Layers in series: R_total = R1 + R2 + …',
            'Same Q flows through every layer',
          ],
        },
      },
      { say: 'Series layers add, just as resistors do. The same heat passes through every layer, so the biggest resistance takes the biggest share of the drop.' },
      {
        say: 'Worked case: a 10 m² wall of 0.2 m brick, then 0.1 m of fiberglass. Inside is 20°C, outside is −5°C. Copy this down.',
        board: {
          title: 'A layered wall, 10 m²',
          lines: [
            'R_brick = 0.2 / (0.7 × 10) = 0.0286 K/W',
            'R_ins = 0.1 / (0.04 × 10) = 0.250 K/W',
            'Q = 25 / 0.2786 = 89.7 W',
            'Brick alone would pass 25 / 0.0286 = 875 W',
            'Between layers: 20 − 89.7 × 0.0286 = 17.4°C',
          ],
        },
      },
      { say: 'Look at that. Ten centimeters of fiberglass cut the loss by a factor of nearly ten, and the insulation holds almost the whole temperature drop.' },
      {
        check: {
          ask: 'In that wall, which layer carries the biggest share of the 25 K temperature drop?',
          replies: ['The brick, since it is heavier', 'The fiberglass, with the larger resistance', 'Both equally', 'It depends on the outdoor wind'],
          right: 1,
          why: 'The drop across a layer is Q × R, and Q is the same for both. The fiberglass has R = 0.25 against 0.029, so it takes about 90% of the drop.',
        },
      },
      {
        say: 'Insulation works because it traps still air, whose k is tiny. Wet insulation or a crushed batt loses the air, and the resistance with it.',
      },
      {
        lab: {
          title: 'Why does metal feel cold?',
          at: 0,
          intro: 'Come to the demonstration table. There is an aluminum block and a wooden block here, both sitting out in the same room for hours.',
          steps: [
            {
              do: 'Lay your palm on the aluminum block',
              see: 'It feels distinctly cold. Heat leaves your hand quickly into the metal, and your skin senses the loss.',
            },
            {
              do: 'Lay your palm on the wooden block',
              see: 'It feels much closer to room temperature, almost warm. Your hand loses heat slowly into the wood.',
            },
            {
              do: 'Read the thermometer on each',
              see: 'I touch a probe to each block. Both read 21°C, exactly the room’s temperature. Neither block is actually colder.',
            },
            {
              do: 'Explain the difference',
              ask: 'Both blocks are at 21°C. Why does the aluminum feel colder?',
              replies: ['Aluminum conducts heat away from your hand much faster', 'Aluminum makes its own cold', 'Wood gives off heat'],
              right: 0,
              why: 'Your hand is warmer than 21°C. Aluminum’s k is over a thousand times wood’s, so it carries heat away from your skin far faster. You feel the rate, not the temperature.',
            },
            {
              do: 'Press the fiberglass sample',
              see: 'It feels barely cool at all. It is mostly trapped air, so it conducts almost nothing.',
            },
          ],
          record: 'In your own words: why do metal handles on a cold day hurt your hand, and a wooden one do not?',
          after: 'Your hand measures how fast heat moves, not how hot something is. That is the whole of conduction.',
        },
      },
      { say: 'One last problem, the kind engineers do all the time. How much insulation do you need to hit a target heat loss?' },
      {
        solve: {
          title: 'How much insulation?',
          prompt: 'A 10 m² wall has 0.2 m of brick (k = 0.7). Inside is 20°C and outside is −5°C. You want the heat loss to be only 50 W by adding fiberglass (k = 0.04). How thick must it be, in meters?',
          answer: 0.189,
          tolerance: 0.004,
          unit: 'm',
          hints: [
            'Total resistance needed: R = ΔT / Q = 25 / 50 = 0.5 K/W. The brick’s resistance is 0.0286 K/W.',
            'The fiberglass must supply 0.5 − 0.0286 = 0.4714 K/W. Then L = R × k × A = 0.4714 × 0.04 × 10.',
          ],
          solution: 'R_total = 25 / 50 = 0.5 K/W. R_brick = 0.2 / (0.7 × 10) = 0.0286. R_ins = 0.5 − 0.0286 = 0.4714 K/W. L = R k A = 0.4714 × 0.04 × 10 = 0.189 m, about 19 cm.',
          after: 'About 19 cm, roughly 7.4 inches. Now you see why house walls get thick when energy codes get stricter.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: what is thermal resistance, and how do you find the heat flow through a wall of several layers?',
          example: 'R = L / (kA) for each layer. Add them in series, then Q = ΔT divided by the total R. The most resistant layer takes the most of the temperature drop.',
        },
      },
      { say: 'Good. Conduction is the easy one: heat through a solid. Next, heat that is carried off by a moving fluid.' },
    ],
    recap: [
      'Fourier’s law: Q = kAΔT/L. Thicker walls pass less heat; better conductors pass more.',
      'Thermal resistance R = L/(kA). Layers in series add, and ΔT = Q·R is Ohm’s law for heat.',
      'Insulation works by trapping still air. The most resistant layer takes the largest temperature drop.',
      'Metal feels cold because it takes heat from your hand fast, not because it is colder.',
    ],
    words: [
      { term: 'conduction', means: 'heat passing through a solid as energy handed along from atom to atom' },
      { term: 'thermal conductivity (k)', means: 'how readily a material conducts heat, in W/(m·K)' },
      { term: 'thermal resistance', means: 'a layer’s resistance to heat flow, L/(kA), in K/W' },
      { term: 'series layers', means: 'layers the same heat must pass through one after another; their resistances add' },
      { term: 'insulation', means: 'a material of very low conductivity, usually one that traps still air' },
    ],
    homework: {
      deed: 'Estimate the heat loss through one wall or window of your home',
      how: 'Measure a window’s width and height in meters to get its area A. For single-pane glass 5 mm thick (k = 1), R = 0.005 / A in K/W. Compute Q = ΔT / R for a day when it is 15 K colder outside. Then compute the same for 0.1 m of fiberglass (k = 0.04). Write both numbers. The real window loses far less than the glass alone predicts. Think about why; Lesson 2 gives the answer: the air films.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'me302-2',
    title: 'Convection: Heat Carried by a Moving Fluid',
    minutes: 14,
    goals: [
      'Use Newton’s law of cooling with a heat transfer coefficient h',
      'Estimate h from the Reynolds and Nusselt numbers',
      'Add convection films to a wall’s thermal resistance',
    ],
    steps: [
      {
        say: 'A hot cup of coffee cools mostly because the air next to it moves away carrying heat. That is convection. Today we put a number on it.',
        board: {
          title: 'ME 302 · Lesson 2: Convection',
          lines: [
            'Newton’s law of cooling and the coefficient h',
            'Natural and forced convection',
            'Re, Pr and Nu: finding h from a correlation',
            'Convection as a thermal resistance',
          ],
        },
      },
      {
        say: 'Heat leaves a hot surface into a fluid. At the wall the fluid is still, so heat conducts through a thin layer. Then moving fluid carries it off.',
        board: {
          title: 'Newton’s law of cooling',
          lines: [
            'Q = h A (Ts − T∞)',
            'h: heat transfer coefficient, W/(m²·K)',
            'Ts: surface temperature, T∞: fluid far away',
            'h is NOT a material property: it depends on the flow',
          ],
        },
      },
      {
        say: 'If the fluid moves by itself, driven by buoyancy as warm fluid rises, that is natural convection. If a fan or pump pushes it, that is forced.',
        board: {
          title: 'Typical h, W/(m²·K)',
          lines: [
            'Natural, air:     2 – 25',
            'Forced, air:      25 – 250',
            'Natural, water:   50 – 1,000',
            'Forced, water:    100 – 20,000',
            'Boiling or condensing: 2,500 – 100,000',
          ],
        },
      },
      {
        check: {
          ask: 'A fan raises a chip’s h from 10 to 40 W/(m²·K). For the same heat flow, what happens to the chip’s temperature rise above the air?',
          replies: ['It rises fourfold', 'It stays the same', 'It falls to a quarter', 'It falls to a half'],
          right: 2,
          why: 'Q = hAΔT, so for fixed Q and A, ΔT = Q/(hA). Four times the h means a quarter of the temperature rise.',
        },
      },
      { say: 'But where does h come from? It depends on the fluid, the speed and the shape. We find it with three dimensionless numbers. You know one already.' },
      {
        say: 'Reynolds, Re, compares inertia with viscosity. Prandtl, Pr, compares momentum diffusion with heat diffusion. The Nusselt number, Nu, is h in disguise.',
        board: {
          title: 'The three numbers',
          lines: [
            'Re = v L / ν          flow regime',
            'Pr = ν / α            fluid property: air 0.71, water ≈ 7',
            'Nu = h L / k          dimensionless h',
            'Correlation: Nu = function of Re and Pr',
          ],
        },
      },
      {
        say: 'For air or water flowing along a flat plate, laminar flow means Re below about 500,000. The average Nusselt number is then easy to compute.',
        board: {
          title: 'Laminar flat plate, worked',
          lines: [
            'Nu = 0.664 √Re · Pr^(1/3)   (Re < 5×10⁵)',
            'Air 20°C, 2 m/s, L = 0.5 m: ν = 1.516e-5, k = 0.0257',
            'Re = 2(0.5)/1.516e-5 = 65,963,   Nu = 152',
            'h = Nu k / L = 152 (0.0257)/0.5 = 7.8 W/(m²·K)',
            'Plate 0.5 m², 50°C: Q = 7.8 × 0.5 × 30 = 117 W',
          ],
        },
      },
      { say: 'Speed matters. In laminar flow h grows as the square root of the speed. In turbulent flow, with a thinner stagnant layer, it grows faster.' },
      {
        check: {
          ask: 'In turbulent flow h goes roughly as v^0.8. If a fan doubles the air speed, h rises by about…',
          replies: ['1.4 times', '1.7 times', '2 times', '4 times'],
          right: 1,
          why: '2^0.8 ≈ 1.74. Doubling the speed does not double the cooling, a classic point: gains from a bigger fan fade quickly.',
        },
      },
      { say: 'Inside a pipe in turbulent flow, use Dittus–Boelter for a fluid being heated: Nu = 0.023 Re^0.8 Pr^0.4. It holds for Re above 10,000.' },
      {
        lab: {
          title: 'A hot bar in air and in water',
          at: 1,
          intro: 'Come over to the lathe. Hollis has just parted off a steel bar, and it is still warm. Let us watch how it cools.',
          steps: [
            {
              do: 'Leave the bar in still air',
              see: 'Hollis clips on a thermometer. The bar starts at 90°C and falls slowly. Natural convection from its surface is weak, with h of only about 10.',
            },
            {
              do: 'Switch on the bench fan',
              see: 'The reading falls noticeably faster. The moving air now takes heat off the surface at a much higher h.',
            },
            {
              do: 'Predict the speed-up',
              ask: 'Hollis says the fan lifts h from about 10 to about 50. For the same bar, roughly how much faster does it lose heat at first?',
              replies: ['Roughly five times as fast', 'About twice as fast', 'No change'],
              right: 0,
              why: 'Q = hAΔT. Same area and same temperature difference, so heat flow scales with h: 50 ÷ 10 = 5. Radiation does not change, so the gain is a bit less.',
            },
            {
              do: 'Lower a second warm bar into a water bucket',
              see: 'It cools in well under a minute. Water’s h is tens to hundreds of times the air’s. Hollis keeps a bucket for exactly this.',
            },
            {
              do: 'Explain the speed',
              ask: 'Why does the same bar cool far faster in water than in moving air?',
              replies: ['Water carries heat far better, so h is much higher', 'Water is colder in every case', 'Air cannot conduct heat'],
              right: 0,
              why: 'Water has a much higher conductivity, density and heat capacity per volume. So h in water is typically a hundred times that of air at the same speed.',
            },
          ],
          record: 'In your own words: what makes h larger, and which would you change first to cool a part?',
          after: 'Hollis’s rule: to cool a part fast, move the fluid. To cool it faster, change the fluid.',
        },
      },
      {
        say: 'Now back to walls. A wall is not only the solid. A thin film of air sits on each side, and each film is a resistance too: R = 1/(hA).',
        board: {
          title: 'Convection is a resistance',
          lines: [
            'R_conv = 1 / (h A)',
            'Glass 5 mm (k = 1), A = 1 m², h_in = 8, h_out = 25:',
            'R = 1/8 + 0.005/1 + 1/25 = 0.17 K/W',
            '20 K across it: Q = 20 / 0.17 = 118 W',
            'The glass itself is 0.005 of the 0.17.',
          ],
        },
      },
      { say: 'The glass hardly resists anything. The still-air films do the work. That is why a double pane, with air trapped between, does so much better.' },
      {
        solve: {
          title: 'Cooling a processor',
          prompt: 'A heat sink with 0.05 m² of surface must lose 20 W to the air. With natural convection, h = 8 W/(m²·K). With a fan, h = 50. How many kelvin above the air does the sink sit with the fan on? Use `Q = h A ΔT`.',
          answer: 8,
          tolerance: 0.2,
          unit: 'K',
          hints: [
            'Solve for the temperature rise: ΔT = Q / (h A).',
            'With the fan: ΔT = 20 / (50 × 0.05) = 20 / 2.5. Without it: 20 / (8 × 0.05) = 50 K.',
          ],
          solution: 'ΔT = Q / (hA). With the fan: 20 / (50 × 0.05) = 20 / 2.5 = 8 K. Without it: 20 / (8 × 0.05) = 50 K. The fan cuts the rise by more than six times.',
          after: '8 K against 50 K. A fan is the cheapest way to cool a chip. That is why laptops have them.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words what the heat transfer coefficient h is, and name two things that raise it.',
          look: ['fluid', 'speed', 'fan', 'water', 'turbulent', 'depends'],
          model: 'h says how well a moving fluid carries heat away from a surface: Q = hAΔT. It is not a material constant. It goes up with faster flow, with turbulence, and with a better fluid like water instead of air.',
        },
      },
      { say: 'One caution: correlations come from experiments. Treat an h from a correlation as good to about 20 percent, never to four digits.' },
      { say: 'Good. So far heat has moved through a solid or a fluid. Next, heat that needs no material at all.' },
    ],
    recap: [
      'Newton’s law of cooling: Q = hA(Ts − T∞). The coefficient h depends on the flow, the fluid and the shape.',
      'Natural convection in air has h of about 2–25; forced, 25–250; water, far higher.',
      'Nu = hL/k. A correlation gives Nu from Re and Pr, and then h. For turbulent flow h grows roughly as v^0.8.',
      'Convection films are resistances 1/(hA), and in a single window they dominate the glass.',
    ],
    words: [
      { term: 'convection', means: 'heat carried away from a surface by a moving fluid' },
      { term: 'heat transfer coefficient (h)', means: 'how well a flow carries heat off a surface, in W/(m²·K)' },
      { term: 'natural convection', means: 'flow driven only by buoyancy, as warm fluid rises' },
      { term: 'forced convection', means: 'flow driven by a fan or pump' },
      { term: 'Nusselt number', means: 'dimensionless form of h, equal to hL/k' },
      { term: 'Prandtl number', means: 'a fluid property comparing momentum diffusion with heat diffusion' },
    ],
    homework: {
      deed: 'Time two cups of hot water cooling, with and without a fan',
      how: 'Heat two identical cups of water to the same temperature (careful, no more than hot tap water). Put one in front of a small fan and one in still air. Record both temperatures every 5 minutes for 30 minutes with any thermometer. Which cooled faster, and by how much after half an hour?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'me302-3',
    title: 'Radiation: Heat as Light',
    minutes: 13,
    goals: [
      'Use the Stefan–Boltzmann law, with temperature in kelvin',
      'Compute net radiation between a surface and its surroundings',
      'Say how emissivity and wavelength change what a surface does',
    ],
    steps: [
      {
        say: 'You feel the sun’s heat across 150 million kilometers of empty space. No air, no solid. That is radiation, and everything above absolute zero does it.',
        board: {
          title: 'ME 302 · Lesson 3: Radiation',
          lines: [
            'Thermal radiation: heat as electromagnetic waves',
            'The Stefan–Boltzmann law, in kelvin',
            'Emissivity, and net radiation exchange',
            'Wavelength: Wien’s law, and why glass traps heat',
          ],
        },
      },
      { say: 'Every surface emits electromagnetic waves. The hotter it is, the more it emits, at shorter wavelengths. Your body glows in the infrared right now.' },
      {
        say: 'The power a surface radiates per square meter depends on its temperature to the fourth power. And the temperature must be absolute.',
        board: {
          title: 'Stefan–Boltzmann law',
          lines: [
            'q = ε σ T⁴            (W/m²)',
            'σ = 5.67 × 10⁻⁸ W/(m²·K⁴)',
            'T in KELVIN: K = °C + 273.15',
            'ε: emissivity, 0 to 1 (a perfect black body is 1)',
          ],
        },
      },
      { say: 'Using Celsius here is the classic mistake, and it ruins the answer. Always convert to kelvin before you raise to the fourth power.' },
      {
        check: {
          ask: 'A surface’s absolute temperature doubles, say from 300 K to 600 K. How much more does it radiate?',
          replies: ['2 times', '4 times', '8 times', '16 times'],
          right: 3,
          why: 'q goes as T⁴, and 2⁴ = 16. Radiation grows very fast with temperature, which is why a furnace wall is so much more dangerous than a warm radiator.',
        },
      },
      {
        say: 'Emissivity tells how close to a perfect radiator the surface is. Most paints, wood and your skin are above 0.9. Polished metals are around 0.05.',
      },
      { say: 'Surfaces absorb radiation too. At a given wavelength, good emitters are good absorbers: absorptivity equals emissivity. A shiny pot loses little.' },
      {
        say: 'Objects exchange radiation. A warm surface in a large room loses heat to the walls, but also absorbs what the walls emit. The net is the difference.',
        board: {
          title: 'Net radiation to the surroundings',
          lines: [
            'q = ε σ (Ts⁴ − Tsur⁴)',
            'ε = 0.8, Ts = 100°C = 373.15 K, Tsur = 20°C = 293.15 K',
            'Ts⁴ − Tsur⁴ = 1.939e10 − 0.738e10 = 1.20e10',
            'q = 0.8 × 5.67e-8 × 1.20e10 ≈ 544 W/m²',
          ],
        },
      },
      { say: 'Indoors, at ordinary temperatures, radiation is not small. It is about as big as natural convection, a few watts per square meter per kelvin each.' },
      {
        lab: {
          title: 'The Leslie cube',
          at: 0,
          intro: 'Come to the demonstration table. This metal cube is filled with hot water, and each of its four faces has a different finish.',
          steps: [
            {
              do: 'Check each face with a contact thermometer',
              see: 'All four faces read the same, about 80°C. The cube is at one temperature all over. Remember that.',
            },
            {
              do: 'Aim the infrared sensor at the matte black face',
              see: 'It reads a strong signal. I write the number down and call it 100%.',
            },
            {
              do: 'Aim it at the polished aluminum face',
              ask: 'Same temperature, same distance. How does the polished face’s signal compare?',
              replies: ['Much lower than the black face', 'The same as the black face', 'Higher than the black face'],
              right: 0,
              why: 'Polished metal has a very low emissivity, around 0.05. At the same temperature it radiates only a small fraction of what the black face does.',
            },
            {
              do: 'Aim it at the white painted face',
              see: 'The signal is almost the same as the black face. It looks completely different to your eye.',
            },
            {
              do: 'Explain the white face',
              ask: 'The white face looks bright, but radiates as strongly as the black one. Why?',
              replies: ['Both emit well in the infrared, which the eye cannot see', 'The white paint is hotter', 'White paint is reflecting the room'],
              right: 0,
              why: 'Color is about visible light. Heat at 80°C is infrared, where white paint is as good a radiator as black. That is why white roof coatings stay cool: they reflect the sun but still emit well.',
            },
          ],
          record: 'In your own words: what does emissivity change, and why is polished metal a good choice for a thermos?',
          after: 'The black and white faces differ in sunlight, not in the infrared. Same body, two different spectra.',
        },
      },
      { say: 'On a clear day at noon the sun puts about 1000 W/m² on the ground. That is what a solar panel, or a black roof, has to work with.' },
      {
        say: 'Hot things glow at shorter wavelengths. Wien’s law gives the peak: the wavelength times the temperature is a constant.',
        board: {
          title: 'Wien’s displacement law',
          lines: [
            'λmax = 2898 μm·K / T',
            'Sun, 5800 K:   0.5 μm  (visible light)',
            'You, 300 K:    9.7 μm  (infrared)',
            'A 3000 K bulb filament peaks near 1 μm: mostly heat',
          ],
        },
      },
      { say: 'Glass passes sunlight but blocks room-temperature infrared. Sun gets in, heat struggles out, and the shut car stops air carrying it off too.' },
      {
        check: {
          ask: 'Why does an incandescent bulb waste most of its power as heat?',
          replies: ['Its glass is too thick', 'Most of what a hot filament radiates is infrared', 'The filament is a bad radiator', 'Electricity cannot make light'],
          right: 1,
          why: 'At about 3000 K the filament peaks near 1 μm, past the red end of the visible band, and most of the output is infrared. That is heat, not light.',
        },
      },
      {
        solve: {
          title: 'Radiation from a hot pipe',
          prompt: 'A pipe surface with emissivity 0.9 is at 80°C in a room at 20°C. Using `q = εσ(Ts⁴ − Tsur⁴)` with kelvin and σ = 5.67×10⁻⁸, how much heat does it radiate net per square meter?',
          answer: 417,
          tolerance: 5,
          unit: 'W/m²',
          hints: [
            'Convert: Ts = 353.15 K and Tsur = 293.15 K. Then raise each to the fourth power.',
            'Ts⁴ = 1.555e10 and Tsur⁴ = 0.738e10. Their difference is about 8.17e9. Multiply by 0.9 × 5.67e-8.',
          ],
          solution: 'Ts = 353.15 K, Tsur = 293.15 K. Ts⁴ = 1.555×10¹⁰, Tsur⁴ = 0.738×10¹⁰, difference 8.17×10⁹. q = 0.9 × 5.67×10⁻⁸ × 8.17×10⁹ ≈ 417 W/m².',
          after: 'About 417 W/m². Over several square meters of hot pipe that is real heat loss, and why pipes are insulated and wrapped in shiny foil.',
        },
      },
      {
        solve: {
          title: 'Where a lamp’s light peaks',
          prompt: 'A tungsten filament runs at 3000 K. Using `λmax = 2898 μm·K / T`, what wavelength does its radiation peak at, in micrometers?',
          answer: 0.966,
          tolerance: 0.02,
          unit: 'μm',
          hints: [
            'Divide the constant 2898 μm·K by the temperature in kelvin.',
            '2898 / 3000.',
          ],
          solution: 'λmax = 2898 / 3000 = 0.966 μm. Visible light runs from about 0.4 to 0.7 μm, so the peak is just beyond red, in the infrared.',
          after: 'Just beyond red. Most of the bulb’s output is infrared, a heater that also happens to glow.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: how do you compute net radiation, and what role does emissivity play?',
          example: 'q = εσ(Ts⁴ − Tsur⁴), always with kelvin. Emissivity says how well a surface emits and absorbs. Shiny metal is low, paint and skin are high.',
        },
      },
      { say: 'Now all three modes are in your hands. Next, we use them to move heat on purpose: fins and heat exchangers.' },
    ],
    recap: [
      'Surfaces radiate q = εσT⁴, with T in kelvin. Doubling the absolute temperature multiplies radiation by 16.',
      'Net radiation to the surroundings is εσ(Ts⁴ − Tsur⁴). Indoors it is comparable to natural convection.',
      'Emissivity is low for polished metal and high for paint and skin. Color in light does not tell you emissivity in the infrared.',
      'Wien’s law: λmax = 2898 μm·K / T. Hot sources glow bluer, and glass traps room-temperature infrared.',
    ],
    words: [
      { term: 'thermal radiation', means: 'heat carried by electromagnetic waves, needing no material' },
      { term: 'Stefan–Boltzmann law', means: 'radiated power per area is εσT⁴, with T in kelvin' },
      { term: 'emissivity', means: 'how closely a surface radiates like a perfect black body, from 0 to 1' },
      { term: 'black body', means: 'an ideal surface that absorbs and emits as much as physics allows' },
      { term: 'Wien’s law', means: 'the peak wavelength of radiation is a constant divided by temperature' },
    ],
    homework: {
      deed: 'Compare the heat you feel from a shiny and a dark surface',
      how: 'Find two pots or cans of the same size, one shiny and one dark (paint one with a marker, or wrap one in foil). Fill both with the same hot tap water. Check the temperature every 10 minutes for an hour. Which cooled faster, and does it match what you learned about emissivity?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'me302-4',
    title: 'Fins and Heat Exchangers',
    minutes: 14,
    goals: [
      'Find the heat a straight fin carries, using its efficiency',
      'Use the log mean temperature difference for a heat exchanger',
      'Compare counterflow and parallel flow',
    ],
    steps: [
      {
        say: 'You know three ways heat moves. Now we use them on purpose: adding surface where convection is weak, and swapping heat between two fluids.',
        board: {
          title: 'ME 302 · Lesson 4: Fins and exchangers',
          lines: [
            'Fins: more surface where h is small',
            'Fin efficiency, tip insulated',
            'Heat exchangers: Q = U A ΔTlm',
            'Counterflow against parallel flow',
          ],
        },
      },
      { say: 'Convection into air is weak, with h of ten to fifty. If you cannot raise h, raise the area. A fin is a strip of metal that adds surface to a hot part.' },
      { say: 'A fin carries heat along its length by conduction while convecting from its sides. Its tip is cooler than its base, so the far metal does less.' },
      {
        say: 'That is captured in the fin efficiency, the actual heat divided by what the whole fin would carry if it stayed at base temperature.',
        board: {
          title: 'A straight fin, tip insulated',
          lines: [
            'm = √( h P / (k Ac) )     P: perimeter, Ac: cross-section',
            'Q = √(h P k Ac) · θb · tanh(mL)',
            'η = tanh(mL) / (mL)',
            'Q = η h (P L) θb          θb = Tbase − T∞',
          ],
        },
      },
      {
        say: 'Worked fin: aluminum, k = 200. It is 0.1 m wide, 2 mm thick and 30 mm long, in air with h = 25. The base is 60 K above the air.',
        board: {
          title: 'Aluminum fin',
          lines: [
            'P ≈ 2(0.1 + 0.002) = 0.204 m,   Ac = 2×10⁻⁴ m²',
            'm = √(25 × 0.204 / (200 × 2×10⁻⁴)) = 11.3 m⁻¹',
            'mL = 0.339,   tanh(mL) = 0.326,   η = 0.96',
            'Q = √(0.204) × 60 × 0.326 ≈ 8.8 W',
          ],
        },
      },
      { say: 'Efficiency 0.96: that fin is nearly as good as if it were all at base temperature. Longer, thinner or lower-k fins have lower efficiency.' },
      {
        check: {
          ask: 'You double the length of a fin that is already long, so that tanh(mL) is nearly 1. What happens to the heat?',
          replies: ['It doubles', 'It rises by about half', 'It almost does not change', 'It halves'],
          right: 2,
          why: 'For a long fin tanh(mL) is almost 1 already, so extra length adds area but almost no heat. The far end never gets hot. Use more fins, not longer ones.',
        },
      },
      { say: 'Fins show up on CPU heat sinks, motorcycle cylinders, radiators and the coils behind a refrigerator. Aluminum and copper are common, for their high k.' },
      { say: 'Now exchangers. A heat exchanger lets two fluids trade heat through a wall without mixing. The simplest is one pipe inside another.' },
      {
        say: 'Two equations do the job. Each stream’s heat comes from its flow and temperature change. The exchanger’s comes from its area and a mean ΔT.',
        board: {
          title: 'Heat exchanger equations',
          lines: [
            'Q = ṁ cp ΔT   (each stream, energy balance)',
            'Q = U A ΔTlm',
            'ΔTlm = (ΔT1 − ΔT2) / ln(ΔT1 / ΔT2)',
            'U: overall coefficient, water to water ≈ 850–1700',
          ],
        },
      },
      {
        say: 'Counterflow: the fluids run in opposite directions. Hot water 80 to 50°C, cold water 20 to 45°C, 0.5 kg/s of hot water and U = 1000.',
        board: {
          title: 'Counterflow, worked',
          lines: [
            'Q = 0.5 × 4180 × 30 = 62,700 W',
            'ΔT1 = 80 − 45 = 35 K,   ΔT2 = 50 − 20 = 30 K',
            'ΔTlm = 5 / ln(35/30) = 32.4 K',
            'A = Q / (U ΔTlm) = 62,700 / (1000 × 32.4) = 1.93 m²',
          ],
        },
      },
      {
        say: 'Run the same job in parallel flow: both fluids enter at the same end. ΔT1 is 60 and ΔT2 is 5, so ΔTlm is only 22 K, and the area grows to 2.8 m².',
      },
      {
        lab: {
          title: 'Parallel flow, then counterflow',
          at: 2,
          intro: 'Come to the test bench. Priyanka has a pipe-in-pipe exchanger, hot water inside and cool water outside, with a thermometer at each end.',
          steps: [
            {
              do: 'Run the fluids in parallel',
              see: 'Hot water enters at 80°C and cold at 20°C, equal flows, both at the left. Hot leaves at 53°C and cold at 47°C. Neither outlet passes the other.',
            },
            {
              do: 'Swap the cold hoses for counterflow',
              see: 'Cold water now enters at the right. Same flows, same inlets. Its outlet reads 53°C, and the hot outlet falls to 47°C. The cold water leaves warmer than the hot water does.',
            },
            {
              do: 'Compare the two outlets',
              ask: 'Counterflow let the cold stream leave hotter than the hot stream. Why can only counterflow do that?',
              replies: ['The coldest cold meets the coldest hot, so a difference lasts all along', 'It uses a different pipe', 'It does not obey the second law'],
              right: 0,
              why: 'In counterflow the cold stream’s exit meets the hot stream’s entrance, so a temperature difference lasts the whole length. Parallel flow can never push the cold outlet past the hot outlet.',
            },
            {
              do: 'Double the cold water flow',
              ask: 'With twice the cold flow, what happens to the cold outlet temperature?',
              replies: ['It falls, since the heat is shared among more water', 'It rises', 'It stays exactly the same'],
              right: 0,
              why: 'Heat moved is Q = ṁ cp ΔT. More cold flow takes a bit more total heat, but each kilogram warms less, so the cold outlet temperature falls.',
            },
          ],
          record: 'In your own words: why is counterflow the better design for the same area?',
          after: 'Almost every serious exchanger, from a car radiator to a power plant condenser, is counterflow or close to it.',
        },
      },
      {
        check: {
          ask: 'For the same duty and the same end temperatures, which arrangement needs less area?',
          replies: ['Parallel, since the fluids start together', 'Counterflow, because its mean ΔT is larger', 'They always need the same', 'It depends on pipe color'],
          right: 1,
          why: 'Area is Q/(U ΔTlm). Counterflow keeps a larger average temperature difference, so for the same Q and U it needs a smaller area.',
        },
      },
      {
        solve: {
          title: 'Size a counterflow exchanger',
          prompt: 'Hot water (0.25 kg/s, cp = 4180) cools from 100°C to 60°C. Cold water heats from 20°C to 50°C in counterflow. U = 800 W/(m²·K). What area is needed, in m²? Use `Q = U A ΔTlm`.',
          answer: 1.166,
          tolerance: 0.02,
          unit: 'm²',
          hints: [
            'Q = 0.25 × 4180 × 40 = 41,800 W. The ends are ΔT1 = 100 − 50 = 50 K and ΔT2 = 60 − 20 = 40 K.',
            'ΔTlm = 10 / ln(1.25) = 44.8 K. A = 41,800 / (800 × 44.8).',
          ],
          solution: 'Q = 0.25 × 4180 × 40 = 41,800 W. ΔT1 = 100 − 50 = 50, ΔT2 = 60 − 20 = 40. ΔTlm = 10 / ln(50/40) = 44.8 K. A = 41,800 / (800 × 44.8) = 1.17 m².',
          after: 'Just over a square meter: a small exchanger. Real ones also need the pressure drop and the cleaning checked.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words why a fin helps cool a part, and why a counterflow exchanger beats a parallel one.',
          look: ['surface', 'area', 'convection', 'efficiency', 'temperature difference', 'counterflow'],
          model: 'Convection into air is weak, so a fin adds surface and carries heat out by conduction. Counterflow keeps a larger temperature difference all along the exchanger, so the same job needs less area.',
        },
      },
      { say: 'That completes the set. From a wall to a fin to a heat exchanger, the same few formulas. Take the test when you are ready.' },
    ],
    recap: [
      'A fin adds surface where h is low. Q = η h A_fin θb, and a long fin stops helping once tanh(mL) nears 1.',
      'An exchanger obeys two equations: Q = ṁ cp ΔT for each stream, and Q = U A ΔTlm.',
      'ΔTlm = (ΔT1 − ΔT2)/ln(ΔT1/ΔT2), with ΔT1 and ΔT2 the differences at the two ends.',
      'Counterflow keeps a larger mean temperature difference than parallel flow, so it needs less area.',
    ],
    words: [
      { term: 'fin', means: 'a strip of metal added to a surface to increase the area for convection' },
      { term: 'fin efficiency', means: 'the heat a fin carries divided by what it would carry at base temperature throughout' },
      { term: 'heat exchanger', means: 'a device that passes heat between two fluids through a wall' },
      { term: 'counterflow', means: 'the two fluids flow in opposite directions' },
      { term: 'log mean temperature difference', means: 'the right average of the temperature differences at the two ends' },
      { term: 'overall coefficient (U)', means: 'the combined heat transfer coefficient across an exchanger’s wall and films' },
    ],
    homework: {
      deed: 'Find the fins and the flow in one real cooling system',
      how: 'Look at a car radiator, a computer heat sink, a refrigerator’s rear coil or a window air conditioner (unplugged, or just look at pictures online). Find the fins and say what metal they probably are. If you can, note which fluids pass through and whether they flow in opposite directions. Write three sentences.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'me302-5',
    title: 'Practice: Insulating a Pipe',
    minutes: 13,
    goals: [
      'Find the conduction resistance of a cylindrical layer',
      'Work out the heat lost from a bare and an insulated pipe',
      'Use the critical radius to tell when insulation helps',
    ],
    steps: [
      {
        say: 'Unit one taught the tools. Now we use them until they are automatic. Most real heat lives in pipes, so today: a pipe, bare and insulated.',
        board: {
          title: 'ME 302 · Lesson 5: Insulating a pipe',
          lines: [
            'Conduction through a cylindrical layer',
            'Bare pipe against insulated pipe',
            'The outer surface temperature',
            'The critical radius, and the slips to watch for',
          ],
        },
      },
      { say: 'A flat wall has the same area all the way through. A pipe’s insulation does not: each layer outward is a bigger ring, so the formula changes.' },
      {
        say: 'For a cylindrical layer, the resistance uses the log of the outer radius over the inner. The outside film uses the outer surface area.',
        board: {
          title: 'Resistances of a pipe, length L',
          lines: [
            'Layer: R = ln(r2 / r1) / (2π k L)',
            'Outside film: R = 1 / (h · 2π r2 L)',
            'Inside film: R = 1 / (h_in · 2π r1 L)',
            'In series, as always: Q = ΔT / ΣR',
          ],
        },
      },
      {
        say: 'A worked case. A pipe 60 mm across, its surface at 80°C, runs 1 m through a 20°C basement. Air h is 10. First bare, then with 25 mm of fiberglass.',
        board: {
          title: 'Worked: 1 m of pipe, ΔT = 60 K',
          lines: [
            'Bare: Q = 10 × (2π × 0.03 × 1) × 60 = 113 W',
            'Fiberglass k = 0.04: r1 = 0.030, r2 = 0.055 m',
            'R_ins = ln(0.055/0.030) / (2π × 0.04) = 2.41 K/W',
            'R_film = 1 / (10 × 2π × 0.055) = 0.29 K/W',
            'Q = 60 / 2.70 = 22.2 W   (an 80% cut)',
          ],
        },
      },
      { say: 'I took the pipe surface at 80°C, so the water inside and the metal wall drop out. A steel or copper wall is thin and conducts well: tiny R.' },
      {
        check: {
          ask: 'In that insulated pipe, the heat passes 2.41 K/W of insulation and 0.29 K/W of air film. Which holds most of the 60 K drop?',
          replies: ['The air film', 'The insulation, about 54 of the 60 K', 'They split it evenly', 'The pipe wall'],
          right: 1,
          why: 'The drop across each is Q × R. 22.2 × 2.41 = 53.6 K across the insulation, and only 6.4 K across the film. The biggest resistance takes the biggest share.',
        },
      },
      { say: 'So the outer skin of the insulation sits at 20 + 6.4 = 26.4°C. That is how you check that lagging makes a hot pipe safe to touch.' },
      {
        solve: {
          title: 'A long run of insulated pipe',
          prompt: 'A pipe 40 mm across, its surface at 70°C, runs 10 m through 15°C air with h = 8 W/(m²·K). It has 20 mm of foam insulation, k = 0.035 W/(m·K). How much heat does the whole run lose, in watts?',
          answer: 150.7,
          tolerance: 2,
          unit: 'W',
          hints: [
            'r1 = 0.02 m and r2 = 0.04 m. R_ins = ln(2) / (2π × 0.035 × 10) = 0.315 K/W.',
            'R_film = 1 / (8 × 2π × 0.04 × 10) = 0.0497 K/W. Q = 55 / (0.315 + 0.0497).',
          ],
          solution: 'R_ins = ln(0.04/0.02) / (2π × 0.035 × 10) = 0.693 / 2.199 = 0.315 K/W. R_film = 1 / (8 × 2π × 0.04 × 10) = 0.0497 K/W. Q = 55 / 0.365 = 151 W. Bare, it would lose 553 W.',
          after: 'About 151 W, against 553 W bare. That is a light bulb or two of heat saved on every 10 m, all day, all year.',
        },
      },
      { say: 'Now a surprise. Insulation adds resistance, but it also adds outer surface for convection. On a thin enough pipe, it can make the loss worse.' },
      {
        say: 'The turning point is the critical radius. Below it, adding insulation raises the heat loss. Above it, more insulation always helps.',
        board: {
          title: 'The critical radius (cylinder)',
          lines: [
            'r_cr = k / h',
            'Fiberglass k = 0.04, h = 10: r_cr = 4 mm',
            'Any real pipe is bigger, so lagging helps',
            'PVC on a wire, k = 0.16, h = 10: r_cr = 16 mm',
            'A thin wire loses MORE heat with its jacket on',
          ],
        },
      },
      {
        check: {
          ask: 'A 2 mm electrical wire gets a plastic jacket with k = 0.2, in still air with h = 10. What does the jacket do to its heat loss?',
          replies: ['Cuts it a lot', 'Nothing at all', 'Raises it, since the radius is under k/h = 20 mm', 'Stops it completely'],
          right: 2,
          why: 'r_cr = k/h = 0.2/10 = 0.02 m = 20 mm. The wire is far below it, so the jacket adds more convecting surface than resistance. Cable jackets help cables shed heat.',
        },
      },
      { say: 'Now the slips. Using the diameter for the area but the radius for the log. Forgetting the outer film. Leaving L out of the layer’s resistance.' },
      { say: 'One more: plugging a thickness into ln(r2/r1). It must be radii. A quick check: the insulated loss must be below the bare loss, or a step is wrong.' },
      {
        lab: {
          title: 'Two hot pipes, one wrapped',
          at: 0,
          intro: 'Come to the demonstration table. Two copper pipes carry the same hot water from one tap. One is bare, one wears a foam sleeve.',
          steps: [
            {
              do: 'Touch the bare pipe, quickly',
              see: 'Hot, near the water’s 50°C. You pull your hand back. The bare copper hands heat to your skin almost as fast as the water brings it.',
            },
            {
              do: 'Touch the foam sleeve',
              see: 'Barely warm, close to room temperature. The foam takes nearly the whole drop, and its outer skin stays cool.',
            },
            {
              do: 'Read the two outlet thermometers',
              see: 'The water leaving the bare pipe reads 47°C. The water leaving the wrapped pipe reads 49.5°C. The bare pipe lost several times more heat.',
            },
            {
              do: 'Predict the sleeve’s outer temperature',
              ask: 'The sleeve takes about 90% of the drop from 50°C water to 21°C air. Roughly what does its skin read?',
              replies: ['About 24°C', 'About 40°C', 'About 50°C'],
              right: 0,
              why: 'The drop is 29 K. If the foam takes 90%, the air film takes about 2.9 K, so the skin sits near 21 + 2.9 ≈ 24°C. The IR thermometer reads 23.8°C.',
            },
          ],
          record: 'In your own words: why is the foam’s outer skin so close to the room’s temperature?',
          after: 'That is the whole case for lagging: less heat lost, and a surface you can safely touch.',
        },
      },
      { say: 'One more for you. Lagging is a safety job too: the skin of a steam pipe must be cool enough to brush against.' },
      {
        solve: {
          title: 'How warm is the lagging?',
          prompt: 'A steam pipe 100 mm across has its surface at 150°C. It wears 50 mm of mineral wool, k = 0.05 W/(m·K), in 25°C air with h = 10 W/(m²·K). Per meter of pipe, what is the temperature of the insulation’s outer surface, in °C?',
          answer: 33.4,
          tolerance: 0.4,
          unit: '°C',
          hints: [
            'r1 = 0.05, r2 = 0.10 m. R_ins = ln(2) / (2π × 0.05) = 2.21 K/W. R_film = 1 / (10 × 2π × 0.10) = 0.159 K/W.',
            'Q = 125 / (2.21 + 0.159) = 52.8 W. The surface is 25 + Q × R_film.',
          ],
          solution: 'R_ins = ln(0.10/0.05) / (2π × 0.05 × 1) = 2.206 K/W. R_film = 1 / (10 × 2π × 0.10) = 0.159 K/W. Q = 125 / 2.365 = 52.8 W. T_surface = 25 + 52.8 × 0.159 = 33.4°C.',
          after: '33.4°C, safe to brush against. Bare, that pipe would lose about 393 W per meter and burn anyone who touched it.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: write the steps to find the heat lost from an insulated pipe, and the two checks you run at the end.',
          example: 'R_ins = ln(r2/r1)/(2πkL), R_film = 1/(h·2πr2·L), add, Q = ΔT/ΣR. Check: Q is below the bare loss, and the surface is T∞ + Q·R_film.',
        },
      },
      { say: 'Good. Next time, the hard part of convection: getting h right from a correlation, step by step, without the usual slips.' },
    ],
    recap: [
      'A cylindrical layer’s resistance is ln(r2/r1)/(2πkL); the outer film’s is 1/(h·2πr2·L). They add in series.',
      'The surface temperature is T∞ + Q·R_film. It tells you whether a pipe is safe to touch.',
      'The critical radius is k/h. Below it insulation raises the loss, which is why thin wires shed heat through their jackets.',
      'Check that the insulated loss is below the bare loss, and use radii, not thicknesses, in the log.',
    ],
    words: [
      { term: 'lagging', means: 'insulation wrapped around a pipe or tank' },
      { term: 'cylindrical resistance', means: 'a pipe layer’s resistance to heat, ln(r2/r1)/(2πkL)' },
      { term: 'critical radius', means: 'the outer radius, k/h for a cylinder, below which adding insulation increases heat loss' },
      { term: 'heat loss per meter', means: 'the heat a pipe loses for each meter of its length, in W/m' },
      { term: 'surface temperature', means: 'the temperature of the outermost skin, set by the film’s share of the drop' },
    ],
    homework: {
      deed: 'Find one hot pipe at home and work out its heat loss, bare and lagged',
      how: '1. Find a hot-water pipe you can see, such as under a sink or by a water heater. Do not open or move anything.\n2. Measure its outside diameter with a ruler or tape, and estimate a length.\n3. Assume the surface is at 50°C, the air at 20°C, and h = 10.\n4. Compute the bare loss, then the loss with 13 mm of foam sleeve (k = 0.035).\n5. Write both, the yearly energy saved at 8,760 hours, and the foam’s outer temperature, on one page.',
      link: 'https://www.energy.gov/energysaver/insulate-hot-water-pipes-energy-savings',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'me302-6',
    title: 'Practice: Getting h Right from a Correlation',
    minutes: 14,
    goals: [
      'Follow the five steps from a flow to its heat transfer coefficient',
      'Pick the right correlation by checking the regime first',
      'Catch a wrong h by comparing it with the typical range',
    ],
    steps: [
      {
        say: 'Last unit, h came from a table or a single formula. On the job you find it yourself, and that is where most heat transfer mistakes are made.',
        board: {
          title: 'ME 302 · Lesson 6: Getting h right',
          lines: [
            'The five steps, every time',
            'Inside a pipe: Dittus–Boelter',
            'Along a plate: laminar or mixed',
            'Natural convection: the Rayleigh number',
          ],
        },
      },
      {
        say: 'Here is the routine. Run it every time, even when you are in a hurry. Most errors hide in step one or step two.',
        board: {
          title: 'From a flow to h: five steps',
          lines: [
            '1. Fluid properties at the right temperature',
            '2. Re (or Ra): which regime is it?',
            '3. Pick the correlation that fits the regime',
            '4. Nu from it, then h = Nu k / L',
            '5. Is h inside the typical range? If not, recheck',
          ],
        },
      },
      { say: 'Step one. Over a plate, look properties up at the film temperature, halfway between surface and fluid. In a pipe, use the fluid’s mean temperature.' },
      {
        check: {
          ask: 'Air at 20°C flows over a plate at 80°C. At what temperature do you look up the air’s properties?',
          replies: ['20°C, the air', '80°C, the plate', '50°C, the film temperature', '100°C, the sum'],
          right: 2,
          why: 'The film temperature is (Ts + T∞)/2 = 50°C. It stands for the air in the thin layer where the heat actually moves.',
        },
      },
      { say: 'Step two decides everything after it. A laminar formula used on a turbulent flow can be off by a third or more.' },
      {
        say: 'Worked case: water at a mean 40°C flows at 1 m/s in a tube 20 mm across, being heated. From the tables: ν = 0.658×10⁻⁶, k = 0.631, Pr = 4.32.',
        board: {
          title: 'Inside a tube: water being heated',
          lines: [
            'Re = v D / ν = 1 × 0.02 / 0.658e-6 = 30,400',
            'Turbulent (above 10,000): Dittus–Boelter fits',
            'Nu = 0.023 Re^0.8 Pr^0.4 = 159',
            'h = Nu k / D = 159 × 0.631 / 0.02 = 5,000',
            'Forced water: 100–20,000. In range.',
          ],
        },
      },
      { say: 'For a fluid being cooled, the Prandtl exponent is 0.3, not 0.4. Under Re of about 2,300 a pipe is laminar, and Nu is a constant near 3.7 to 4.4.' },
      { say: 'Your turn. The same five steps, slowly, writing each one down with its unit.' },
      {
        solve: {
          title: 'Water in a tube',
          prompt: 'Water at a mean 30°C flows at 0.8 m/s in a tube 25 mm across and is being heated. Properties: ν = 0.801×10⁻⁶ m²/s, k = 0.615 W/(m·K), Pr = 5.42. Use `Nu = 0.023 Re^0.8 Pr^0.4`. What is h, in W/(m²·K)?',
          answer: 3666,
          tolerance: 40,
          unit: 'W/(m²·K)',
          hints: [
            'Re = 0.8 × 0.025 / 0.801e-6 = 24,970, turbulent. So Dittus–Boelter applies.',
            'Re^0.8 = 3,295 and Pr^0.4 = 1.97, so Nu = 0.023 × 3,295 × 1.97 = 149. Then h = 149 × 0.615 / 0.025.',
          ],
          solution: 'Re = 0.8 × 0.025 / 0.801×10⁻⁶ = 24,970 (turbulent). Nu = 0.023 × 24,970^0.8 × 5.42^0.4 = 149. h = Nu k / D = 149 × 0.615 / 0.025 = 3,670 W/(m²·K), inside the range for forced water.',
          after: 'About 3,700. Step five passes: forced water runs from about a hundred to twenty thousand.',
        },
      },
      {
        say: 'Now along a plate. Air at 300 K at 10 m/s over a plate 1 m long: Re = 629,000. That is past 500,000, so the back of the plate is turbulent.',
        board: {
          title: 'A plate past transition',
          lines: [
            'Re = 10 × 1 / 15.89e-6 = 629,000',
            'Laminar formula (wrong here): h = 12.3',
            'Mixed: Nu = (0.037 Re^0.8 − 871) Pr^(1/3)',
            'Nu = 660, h = 660 × 0.0263 / 1 = 17.4',
            'The wrong formula was 30% low',
          ],
        },
      },
      {
        check: {
          ask: 'You get h = 400 W/(m²·K) for air blown by a desk fan over a warm plate. What should you do?',
          replies: ['Recheck it: forced air is usually 25–250', 'Use it, since a correlation is exact', 'Double it to be safe', 'Switch to the laminar formula'],
          right: 0,
          why: 'Step five. 400 is outside what forced air gives, so something slipped: a property in the wrong units, a diameter for a length, or the wrong regime.',
        },
      },
      { say: 'Natural convection has no speed, so no Reynolds number. Buoyancy drives it, and the Rayleigh number takes Re’s place.' },
      {
        say: 'For a vertical plate with Ra under about a billion, the flow is laminar and Nu = 0.59 Ra^¼. Here is a warm panel, 0.5 m tall, at 60°C in 20°C air.',
        board: {
          title: 'Natural convection, vertical plate',
          lines: [
            'Ra = g β ΔT L³ / (ν α),   β = 1 / T_film (in K)',
            'Film 40°C = 313 K: ν = 1.70e-5, α = 2.40e-5',
            'Ra = 9.81 × (1/313) × 40 × 0.5³ / (ν α) = 3.8e8',
            'Nu = 0.59 Ra^¼ = 82.6',
            'h = 82.6 × 0.0271 / 0.5 = 4.5 W/(m²·K)',
          ],
        },
      },
      {
        solve: {
          title: 'A warm wall in still air',
          prompt: 'A vertical panel 0.4 m tall has Ra = 2.0×10⁸ in still air, and the air’s k at the film temperature is 0.027 W/(m·K). Use `Nu = 0.59 Ra^0.25`. What is h, in W/(m²·K)?',
          answer: 4.74,
          tolerance: 0.06,
          unit: 'W/(m²·K)',
          hints: [
            'Ra^0.25 is the square root of the square root. √(2×10⁸) = 14,142, and √14,142 = 118.9.',
            'Nu = 0.59 × 118.9 = 70.2. Then h = Nu k / L = 70.2 × 0.027 / 0.4.',
          ],
          solution: 'Ra^0.25 = (2×10⁸)^0.25 = 118.9. Nu = 0.59 × 118.9 = 70.2. h = 70.2 × 0.027 / 0.4 = 4.74 W/(m²·K), in the 2–25 range for natural convection in air.',
          after: '4.7, squarely in the range for still air. Notice how weakly h depends on the panel: only the fourth root of Ra.',
        },
      },
      { say: 'Now let us test a correlation against a real plate, as you would on the job.' },
      {
        lab: {
          title: 'Correlation against measurement',
          at: 2,
          intro: 'Come to the test bench. Priyanka has a heated aluminum plate with a known power input, a thermocouple on it, and a fan with a speed meter.',
          steps: [
            {
              do: 'Run the heater at 10 W with the fan off',
              see: 'The plate settles at 41°C in 21°C air after ten minutes. Its exposed area is 0.1 m². Priyanka writes it down.',
            },
            {
              do: 'Work out the measured h',
              ask: 'Ignoring radiation, what h does that give? Use h = Q / (A ΔT).',
              replies: ['5 W/(m²·K)', '50 W/(m²·K)', '0.5 W/(m²·K)'],
              right: 0,
              why: 'h = 10 / (0.1 × 20) = 5 W/(m²·K). Some of the 10 W actually left by radiation, so the true convective h is a little lower still.',
            },
            {
              do: 'Turn the fan to 3 m/s and wait',
              see: 'The plate falls and settles at 28.5°C. Same 10 W, so h has risen to about 13. The correlation for this plate and speed predicts 11.',
            },
            {
              do: 'Judge the agreement',
              ask: 'Measured 13, correlation 11. What do you conclude?',
              replies: ['Good agreement: within the 20% a correlation is good for', 'The correlation is wrong', 'The thermocouple is broken'],
              right: 0,
              why: 'Correlations are fits to experiments, good to about 20%. A fan’s air is also more turbulent than a smooth tunnel, which raises h. 13 against 11 is a sound match.',
            },
          ],
          record: 'In your own words: how would you measure h on a real part, and how close should it come to the correlation?',
          after: 'Measure when you can, calculate when you must, and never trust either to four digits.',
        },
      },
      { say: 'The slips to watch: a diameter where the formula wants a length, ν in centistokes, a Celsius temperature in β, and a laminar formula past transition.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words how you get h for a new flow, and how you know when your answer is wrong.',
          look: ['properties', 'film temperature', 'Reynolds', 'regime', 'correlation', 'range'],
          model: 'Look up properties at the film or mean temperature, find Re or Ra to know the regime, choose the correlation that fits, get Nu and then h = Nu k/L. If h is outside the usual range for that fluid and flow, recheck.',
        },
      },
      { say: 'Good. Next we let time back in: how long a hot part takes to cool, and how long a cold one takes to warm.' },
    ],
    recap: [
      'Five steps: properties at the right temperature, Re or Ra, the regime’s correlation, Nu then h, and a range check.',
      'In a turbulent pipe, Nu = 0.023 Re^0.8 Pr^0.4 when heating. Past Re = 500,000 a plate needs the mixed formula.',
      'Natural convection uses Ra = gβΔTL³/(να); for a vertical plate under 10⁹, Nu = 0.59 Ra^¼.',
      'A correlation is good to about 20%. An h far outside its fluid’s usual range means a slip.',
    ],
    words: [
      { term: 'film temperature', means: 'the average of the surface and free-stream temperatures, where properties are read' },
      { term: 'correlation', means: 'a formula fitted to experiments that gives Nu from Re, Pr or Ra' },
      { term: 'Dittus–Boelter equation', means: 'Nu = 0.023 Re^0.8 Pr^n for turbulent flow in a pipe' },
      { term: 'Rayleigh number', means: 'the dimensionless strength of buoyancy-driven flow, gβΔTL³/(να)' },
      { term: 'transition', means: 'where a flow changes from laminar to turbulent' },
      { term: 'regime', means: 'whether a flow is laminar, turbulent or mixed, which decides the correlation' },
    ],
    homework: {
      deed: 'Find h for a real flow with the five steps, on one page',
      how: '1. Pick a flow you know: air from a hair dryer over your hand, water in a garden hose, or wind on a window.\n2. Estimate the speed and size honestly, and write where the numbers came from.\n3. Look up the fluid’s properties in a free online table at the right temperature.\n4. Find Re, name the regime, choose the correlation, and compute Nu and h.\n5. Check h against the typical range, and write one line on how sure you are.',
      link: 'https://www.engineeringtoolbox.com/dry-air-properties-d_973.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'me302-7',
    title: 'Practice: How Long to Cool? The Lumped Model',
    minutes: 14,
    goals: [
      'Check the Biot number to see if a part cools evenly',
      'Find a part’s time constant and its temperature after a given time',
      'Find how long a part takes to cool to a target temperature',
    ],
    steps: [
      {
        say: 'So far everything was steady: temperatures that never change. Real parts heat up and cool down. Today, time: how long until it is safe to handle?',
        board: {
          title: 'ME 302 · Lesson 7: Cooling over time',
          lines: [
            'The Biot number: does it cool evenly?',
            'The lumped model and its time constant τ',
            'Temperature after a time, time to a temperature',
            'A sensor has a time constant too',
          ],
        },
      },
      { say: 'Picture a hot part in cool air. Heat leaves its surface by convection. If it conducts well inside, the whole part stays at nearly one temperature.' },
      {
        say: 'The test for that is the Biot number: the resistance inside the part over the resistance of the film outside. Small Biot, even temperature.',
        board: {
          title: 'The Biot number',
          lines: [
            'Bi = h Lc / k_solid      Lc = V / A',
            'Bi < 0.1: the lumped model is good to ~5%',
            'Sphere: Lc = r/3     Long cylinder: Lc = r/2',
            'Plate cooled on both faces: Lc = half the thickness',
            'k here is the SOLID’s, not the fluid’s',
          ],
        },
      },
      {
        check: {
          ask: 'A steel block 0.3 m on each side (Lc = 0.05 m, k = 45) is quenched in water with h = 1,000. Can you treat it as one temperature?',
          replies: ['Yes, steel conducts well', 'Yes, since Bi = 0.001', 'No: Bi = 1.1, so its middle lags its skin', 'Only if the water is cold'],
          right: 2,
          why: 'Bi = 1,000 × 0.05 / 45 = 1.1, far over 0.1. The surface cools fast while the core stays hot. That uneven cooling is why big quenched parts can crack.',
        },
      },
      {
        say: 'When Bi is small, an energy balance on the whole part gives an exponential decay. Its time constant τ is the part’s heat capacity over hA.',
        board: {
          title: 'The lumped model',
          lines: [
            'τ = ρ V c / (h A) = ρ c Lc / h',
            'T − T∞ = (Ti − T∞) · e^(−t/τ)',
            'After τ: 37% of the difference is left',
            'After 3τ: 5% left.  After 5τ: under 1%',
            'Time to a target: t = τ · ln(θi / θ)',
          ],
        },
      },
      {
        say: 'Worked: a steel ball 20 mm across, from 200°C, cools in 25°C air with h = 25. Steel: ρ = 7,850, c = 475, k = 45. When can it be picked up, at 50°C?',
        board: {
          title: 'Worked: a steel ball',
          lines: [
            'Lc = r/3 = 0.0033 m,  Bi = 25 × 0.0033 / 45 = 0.002',
            'τ = 7850 × 475 × 0.0033 / 25 = 497 s',
            'θi = 200 − 25 = 175 K,  θ = 50 − 25 = 25 K',
            't = 497 × ln(175 / 25) = 497 × 1.95 = 967 s',
            'About 16 minutes',
          ],
        },
      },
      { say: 'Always check Biot first. Here 0.002, so the lumped model is very good. Note that only temperature differences appear, so Celsius works fine.' },
      { say: 'Your turn. An aluminum plate, cooled on both faces. Remember what Lc is for a plate.' },
      {
        solve: {
          title: 'Cooling an aluminum plate',
          prompt: 'An aluminum plate 5 mm thick (ρ = 2,700 kg/m³, c = 900 J/(kg·K), k = 200) leaves an oven at 150°C and cools on both faces in 20°C air, h = 20 W/(m²·K). How many seconds until it reaches 40°C?',
          answer: 568.6,
          tolerance: 6,
          unit: 's',
          hints: [
            'Lc = half the thickness = 0.0025 m. Bi = 20 × 0.0025 / 200 = 0.00025, so lumped is fine. τ = 2,700 × 900 × 0.0025 / 20.',
            'τ = 303.75 s. θi = 130 K and θ = 20 K, so t = 303.75 × ln(130 / 20) = 303.75 × 1.872.',
          ],
          solution: 'Lc = 0.0025 m; Bi = 0.00025. τ = ρ c Lc / h = 2,700 × 900 × 0.0025 / 20 = 303.75 s. t = τ ln(θi/θ) = 303.75 × ln(130/20) = 303.75 × 1.872 = 569 s, about 9.5 minutes.',
          after: 'About nine and a half minutes. A thin sheet has little heat to give, so it cools fast.',
        },
      },
      {
        lab: {
          title: 'Timing a cooling slug',
          at: 1,
          intro: 'Come to the lathe. Hollis has turned a steel slug, 25 mm across and 50 mm long. Friction has warmed it to 90°C. Let us time it.',
          steps: [
            {
              do: 'Set it on wooden blocks and clip on a thermocouple',
              see: 'It reads 90°C in 21°C air. Hollis starts a stopwatch. The air and the radiation together give an effective h of about 20.',
            },
            {
              do: 'Read it at 10 and 20 minutes',
              see: 'At 10 minutes it reads 57°C. At 20 minutes, 40°C. The drop slows as the slug nears the room’s temperature.',
            },
            {
              do: 'Find its time constant',
              ask: 'At 10 minutes θ = 36 of the starting 69 K. ln(69/36) = 0.65. What is τ?',
              replies: ['About 920 s, some 15 minutes', 'About 390 s', 'About 6,000 s'],
              right: 0,
              why: 't = τ ln(θi/θ), so τ = 600 / 0.65 ≈ 920 s. The theory, ρ c Lc / h with Lc = 5 mm, gives 930 s. They agree.',
            },
            {
              do: 'Check the 20-minute reading against it',
              see: 'With τ = 920 s, θ at 1,200 s is 69 × e^(−1.30) = 19 K, so 40°C. The thermocouple reads exactly that. One number predicts the whole curve.',
            },
          ],
          record: 'In your own words: how can you find τ from two readings, and what does τ tell you?',
          after: 'That is how you find h on a real part, too: time it, find τ, and work h back from ρ c Lc / τ.',
        },
      },
      { say: 'Two readings, and the whole curve is known. That is the power of a model with one number in it.' },
      { say: 'Sensors obey the same law. A thermocouple bead must heat up to read a new temperature, so it lags. Its time constant says how fast it can follow.' },
      {
        solve: {
          title: 'How fast can a thermocouple read?',
          prompt: 'A thermocouple bead is a sphere 1 mm across, with ρ = 8,500 kg/m³ and c = 400 J/(kg·K). It is plunged into a gas stream with h = 100 W/(m²·K). What is its time constant, in seconds?',
          answer: 5.67,
          tolerance: 0.08,
          unit: 's',
          hints: [
            'For a sphere, Lc = r/3 = 0.0005 / 3 m.',
            'τ = ρ c Lc / h = 8,500 × 400 × (0.0005/3) / 100.',
          ],
          solution: 'Lc = r/3 = 0.0005/3 = 1.667×10⁻⁴ m. τ = 8,500 × 400 × 1.667×10⁻⁴ / 100 = 5.67 s. To read within 1% of a sudden step it needs about 4.6τ ≈ 26 s.',
          after: 'Almost six seconds. A reading taken too soon is wrong, which is why a probe needs a moment to settle.',
        },
      },
      {
        check: {
          ask: 'A part with τ = 10 minutes is taken out of a furnace. Roughly how long until it has made 95% of its way to room temperature?',
          replies: ['10 minutes', '30 minutes', '95 minutes', '5 minutes'],
          right: 1,
          why: 'After 3τ only e^(−3) ≈ 5% of the difference is left. So about 3 × 10 = 30 minutes. Each further τ takes the rest down by the same factor.',
        },
      },
      { say: 'That is why a foundry leaves big castings to cool overnight. More mass per unit of surface means a longer τ.' },
      { say: 'The slips: Lc taken as the radius instead of V/A, a plate cooled on two faces counted as one, and the fluid’s k put into the Biot number.' },
      { say: 'One more: skipping the Biot check. A thick part in water fails it, and needs the charts or software made for a solid that lags inside.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: write the steps to find how long a hot part takes to cool, with the check you run first.',
          example: 'Find Lc = V/A and Bi = hLc/k. If Bi < 0.1, τ = ρcLc/h. Then t = τ ln(θi/θ), with θ the difference from the surroundings.',
        },
      },
      { say: 'Good. Next lesson puts all three modes together, and we do a full exchanger the quick way.' },
    ],
    recap: [
      'Bi = hLc/k_solid with Lc = V/A. Under 0.1 the part cools at nearly one temperature.',
      'τ = ρcLc/h, and the difference from the surroundings falls as e^(−t/τ): 37% left after τ, 5% after 3τ.',
      'Time to a target: t = τ ln(θi/θ). Two readings give τ, and τ gives h.',
      'Sensors lag by their own τ. Let a probe settle for several time constants before you trust it.',
    ],
    words: [
      { term: 'transient', means: 'changing with time, as a part heats up or cools down' },
      { term: 'Biot number', means: 'the ratio hLc/k of the resistance inside a solid to the film’s outside' },
      { term: 'lumped model', means: 'treating a whole body as one temperature, valid when Bi < 0.1' },
      { term: 'time constant (τ)', means: 'ρVc/(hA): the time for 63% of a temperature change to happen' },
      { term: 'characteristic length', means: 'a body’s volume over its surface area, V/A' },
    ],
    homework: {
      deed: 'Time a warm object cooling and find its time constant',
      how: '1. Fill a mug or a metal can with hot tap water (not boiling) and put a kitchen thermometer in it.\n2. Note the room temperature. Read the water every 2 minutes for 30 minutes, stirring gently first.\n3. For each reading, compute θ = T − T_room and ln(θi/θ).\n4. Plot ln(θi/θ) against time on paper or in a spreadsheet. It should be close to a straight line through zero; τ is 1 over the slope.\n5. Write τ, and how long the model says the water takes to fall to 30°C.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'me302-8',
    title: 'Practice: Convection and Radiation Together',
    minutes: 14,
    goals: [
      'Turn radiation into an equivalent coefficient h_rad',
      'Add convection and radiation from the same surface',
      'Find an unknown surface temperature by a quick iteration',
    ],
    steps: [
      {
        say: 'Real hot things lose heat two ways at once: convection to the air and radiation to the walls. Today we add them properly and check our work.',
        board: {
          title: 'ME 302 · Lesson 8: Both at once',
          lines: [
            'Radiation as a coefficient, h_rad',
            'Two paths in parallel: h_total = h_conv + h_rad',
            'Finding a surface temperature by iteration',
            'When radiation matters, and when it does not',
          ],
        },
      },
      { say: 'Radiation goes as the fourth power of temperature, which does not fit our tidy resistances. But we can factor it into the same shape as convection.' },
      {
        say: 'Factor T⁴ minus Tsur⁴, and the net radiation looks just like Newton’s law, with its own coefficient. Temperatures in kelvin, always.',
        board: {
          title: 'The radiation coefficient',
          lines: [
            'Q_rad = ε σ A (Ts⁴ − Tsur⁴) = h_rad A (Ts − Tsur)',
            'h_rad = ε σ (Ts² + Tsur²)(Ts + Tsur)',
            'σ = 5.67×10⁻⁸ W/(m²·K⁴); T in kelvin',
            'Near room temperature, black: h_rad ≈ 6',
          ],
        },
      },
      { say: 'Six! That is the same size as natural convection. So in still air, radiation carries about half the heat. Forgetting it is a big mistake.' },
      {
        say: 'Worked: a painted pipe, ε = 0.8, 60 mm across, at 80°C in a 20°C room, with natural convection h = 8. Per meter of pipe:',
        board: {
          title: 'Worked: a painted pipe, per meter',
          lines: [
            'Ts = 353 K, Tsur = 293 K',
            'h_rad = 0.8 × 5.67e-8 × (353² + 293²)(353 + 293) = 6.2',
            'A = π × 0.06 × 1 = 0.188 m²',
            'Q_conv = 8 × 0.188 × 60 = 90 W',
            'Q_rad = 6.2 × 0.188 × 60 = 70 W.  Total 160 W',
          ],
        },
      },
      { say: 'The two paths leave the same surface side by side, so they act in parallel. Their coefficients simply add: h_total = 8 + 6.2 = 14.2.' },
      {
        check: {
          ask: 'A heat sink sits in a fan’s strong airflow, with h_conv = 100. Black anodizing raises its h_rad from 0.5 to 6. How much does it help?',
          replies: ['A lot: radiation always dominates', 'Little: about 5%, since convection is 100', 'It doubles the cooling', 'It makes it worse'],
          right: 1,
          why: 'h_total goes from 100.5 to 106, about 5%. Radiation matters most where convection is weak: still air, high temperatures, or a vacuum.',
        },
      },
      { say: 'Your turn: find h_rad for a hotter surface. Remember to turn every temperature into kelvin first.' },
      {
        solve: {
          title: 'The radiation coefficient',
          prompt: 'A surface with ε = 0.9 is at 100°C, in a room whose walls are at 20°C. Using σ = 5.67×10⁻⁸ W/(m²·K⁴), what is h_rad, in W/(m²·K)?',
          answer: 7.65,
          tolerance: 0.08,
          unit: 'W/(m²·K)',
          hints: [
            'Ts = 373 K and Tsur = 293 K. Ts² + Tsur² = 139,129 + 85,849 = 224,978.',
            'Ts + Tsur = 666. h_rad = 0.9 × 5.67×10⁻⁸ × 224,978 × 666.',
          ],
          solution: 'Ts = 373 K, Tsur = 293 K. h_rad = εσ(Ts² + Tsur²)(Ts + Tsur) = 0.9 × 5.67×10⁻⁸ × 224,978 × 666 = 7.65 W/(m²·K).',
          after: '7.6, bigger than at room temperature. h_rad climbs steeply as things get hot, roughly as T³.',
        },
      },
      { say: 'Now the hard case: you know the heat, not the temperature. h_rad depends on Ts, so you guess, solve, and correct. Two passes usually do it.' },
      {
        say: 'An electronics box has 0.2 m² of skin and makes 40 W. Room 25°C, h_conv = 5, ε = 0.9. How hot does its skin get?',
        board: {
          title: 'Iterate for the surface temperature',
          lines: [
            'Guess Ts = 45°C: h_rad = 6.0, h_total = 11.0',
            'ΔT = Q / (h A) = 40 / (11.0 × 0.2) = 18.2 K',
            'So Ts = 43.2°C. Recompute h_rad at 43°C: still 6.0',
            'Settled: Ts ≈ 43°C',
            'Ignoring radiation would say 65°C: very wrong',
          ],
        },
      },
      {
        solve: {
          title: 'A shiny box instead',
          prompt: 'The same box (0.2 m², 40 W, room 25°C, h_conv = 5) is polished aluminum with ε = 0.05, so h_rad is only about 0.35. Using h_total = 5.35, what skin temperature does it reach, in °C?',
          answer: 62.4,
          tolerance: 0.6,
          unit: '°C',
          hints: [
            'ΔT = Q / (h_total A) = 40 / (5.35 × 0.2).',
            '5.35 × 0.2 = 1.07, and 40 / 1.07 = 37.4 K. Add the room’s 25°C.',
          ],
          solution: 'ΔT = 40 / (5.35 × 0.2) = 40 / 1.07 = 37.4 K, so Ts = 25 + 37.4 = 62.4°C. Check h_rad at 335 K: 0.05 × σ × (335² + 298²)(633) = 0.36. It holds.',
          after: 'About 62°C, against 43°C painted. A coat of paint dropped the skin nearly twenty degrees, with no fan at all.',
        },
      },
      {
        lab: {
          title: 'Polished face, painted face',
          at: 2,
          intro: 'Come to the test bench. Priyanka has two twin aluminum plates, each with a 10 W heater. One is polished bright; one is painted matte black.',
          steps: [
            {
              do: 'Switch on both heaters and wait ten minutes',
              see: 'Both warm up together at first. Then the black plate levels off while the polished one keeps climbing a while longer.',
            },
            {
              do: 'Read the two thermocouples',
              see: 'The polished plate settles at 40°C. The black one settles at 30°C. Same power, same air, same size. Ten degrees, from paint alone.',
            },
            {
              do: 'Point the IR thermometer at the polished plate',
              see: 'It reads 23°C, nearly room temperature. The plate emits so little that the gun mostly sees the room reflected in it. A shiny surface fools an IR gun.',
            },
            {
              do: 'Explain the ten degrees',
              ask: 'Why does the black plate run ten degrees cooler?',
              replies: ['Its ε of 0.9 adds an h_rad of about 6 to natural convection’s 5', 'Black paint conducts heat better', 'The polished plate has a stronger heater'],
              right: 0,
              why: 'Polished aluminum has ε near 0.05, so it radiates almost nothing. Paint brings ε to 0.9, which roughly doubles the total h in still air and so about halves the rise above the room.',
            },
          ],
          record: 'In your own words: when is it worth painting or anodizing a part to cool it, and when is it not?',
          after: 'That is why so many passive heat sinks are black anodized, and why an IR gun needs tape or paint on a shiny part.',
        },
      },
      { say: 'Check your work three ways. First, kelvin in every T⁴. Second, in still air near room temperature, radiation and convection come out about equal.' },
      { say: 'Third, the energy balance closes: convection plus radiation must add up to the heat the device makes. If they do not, find the slip before you report.' },
      {
        check: {
          ask: 'You find h_rad = 0.01 for a black surface at 50°C in a 20°C room. What is the most likely slip?',
          replies: ['Nothing: that is normal', 'You used Celsius in the T² and T terms', 'You forgot the emissivity', 'The room is too cold'],
          right: 1,
          why: 'With Celsius, (50² + 20²)(50 + 20) is tiny, so h_rad comes out hundreds of times too small. In kelvin it is about 6.6, as it should be near room temperature.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words how to find the temperature of a surface that gives off a known heat by both convection and radiation.',
          look: ['h_rad', 'kelvin', 'parallel', 'add', 'guess', 'iterate'],
          model: 'Turn radiation into h_rad = εσ(Ts²+Tsur²)(Ts+Tsur) in kelvin. The two paths are in parallel, so add h_conv and h_rad. Guess Ts, find ΔT = Q/(h_total·A), recompute h_rad, and repeat until Ts stops changing.',
        },
      },
      { say: 'That ends the practice unit. Next we go on the job: cooling real electronics the way a thermal engineer does.' },
    ],
    recap: [
      'h_rad = εσ(Ts² + Tsur²)(Ts + Tsur), in kelvin. Near room temperature a black surface has h_rad ≈ 6.',
      'Convection and radiation leave a surface in parallel: add their coefficients.',
      'If the heat is known and the temperature is not, guess Ts, solve, recompute h_rad, and repeat.',
      'In still air radiation is about half the loss; in strong forced flow it hardly matters.',
    ],
    words: [
      { term: 'radiation coefficient (h_rad)', means: 'net radiation written in the shape of Newton’s law, per kelvin of difference' },
      { term: 'combined coefficient', means: 'the sum of the convection and radiation coefficients from one surface' },
      { term: 'parallel paths', means: 'heat routes leaving the same place side by side; their conductances add' },
      { term: 'iteration', means: 'solving by guessing, correcting and repeating until the answer settles' },
      { term: 'anodizing', means: 'an oxide layer grown on aluminum, often dyed black, that raises its emissivity' },
    ],
    homework: {
      deed: 'Find the skin temperature of one device at home, on paper and in real life',
      how: '1. Pick a device that runs warm and stays on, such as a Wi-Fi router, a cable box or a game console. Read its power rating on its label.\n2. Measure its outer area roughly, in square meters.\n3. Assume half the rated power leaves as heat at the skin, h_conv = 5 and ε = 0.9, and iterate for Ts.\n4. Feel or measure the real skin with a kitchen thermometer held against it.\n5. Write both numbers and one line on why they differ. Do not open, cover or block any device.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'me302-9',
    title: 'On the Job: Will the Chip Run Too Hot?',
    minutes: 14,
    goals: [
      'Read a datasheet’s thermal numbers and build the chain from junction to air',
      'Find the heat sink resistance a part needs, with a margin',
      'Report the result to a manager in a short, honest email',
    ],
    steps: [
      {
        say: 'Welcome to the job. This unit, each lesson is a real request from real work. Today an email from your manager: “Will the new board overheat?”',
        board: {
          title: 'ME 302 · Lesson 9: Cooling a chip',
          lines: [
            'The request: will the processor run too hot?',
            'The datasheet: the numbers that matter',
            'The chain of resistances, junction to air',
            'Choosing a heat sink, with a margin',
            'The answer, in an email',
          ],
        },
      },
      { say: 'The board has a processor that turns 15 W into heat. It sits in a closed box, where the air near it can reach 45°C on a hot day.' },
      { say: 'Start with the chip’s datasheet, the maker’s document. Its thermal section gives the limits and the resistances. Read it before anything else.' },
      {
        say: 'The heat leaves the silicon, the junction, and crosses a chain of resistances in series to the air. You know this from lesson 1.',
        board: {
          title: 'Junction to air: a series chain',
          lines: [
            'R_jc: junction to case (from the datasheet)',
            'R_cs: case to sink: the thermal paste or pad',
            'R_sa: sink to air: from the heat sink’s datasheet',
            'Tj = T_air + P × (R_jc + R_cs + R_sa)',
            'Limit: Tj,max from the datasheet. Never past it.',
          ],
        },
      },
      {
        check: {
          ask: 'The datasheet also lists θ_JA, junction to air, measured on a standard JEDEC test board. Can you use it to design your heat sink?',
          replies: ['Yes, it is the whole answer', 'No: it is for comparing packages, measured on a test board unlike yours', 'Only in winter', 'Yes, if you double it'],
          right: 1,
          why: 'θ_JA is measured to the JESD51 standards on a set test board in still air. It compares packages fairly. Your board, box and airflow differ, so build your own chain.',
        },
      },
      {
        say: 'Here is the budget. Our datasheet says Tj,max = 105°C, R_jc = 0.5 K/W, and the pad we plan to use is 0.2 K/W. We keep 10 K in hand.',
        board: {
          title: 'Worked: the resistance budget',
          lines: [
            'Design to 95°C: 10 K below the 105°C limit',
            'Total allowed = (95 − 45) / 15 W = 3.33 K/W',
            'Minus R_jc + R_cs = 0.5 + 0.2 = 0.7 K/W',
            'So R_sa must be 2.63 K/W or less',
            'Read R_sa at YOUR airflow, not the best case',
          ],
        },
      },
      { say: 'Why the margin? The air may run hotter, the pad may be thinner, dust builds up. And a chip run cooler lasts longer.' },
      { say: 'Heat sink datasheets give R_sa as a curve against airflow. The same sink may be 6 K/W in still air and 2 K/W with a fan. Read the right point.' },
      {
        solve: {
          title: 'Junction temperature',
          prompt: 'A power chip makes 20 W. R_jc = 0.4 K/W, the paste is R_cs = 0.1 K/W, and the heat sink is R_sa = 2.0 K/W at the box’s airflow. The air near it is 40°C. What is the junction temperature, in °C?',
          answer: 90,
          tolerance: 0.5,
          unit: '°C',
          hints: [
            'The three resistances are in series: add them. 0.4 + 0.1 + 2.0 = 2.5 K/W.',
            'Tj = 40 + 20 × 2.5.',
          ],
          solution: 'R_total = 0.4 + 0.1 + 2.0 = 2.5 K/W. Tj = T_air + P × R_total = 40 + 20 × 2.5 = 90°C.',
          after: 'Ninety degrees. Whether that is good depends on the datasheet’s limit, and on the margin your team asks for.',
        },
      },
      {
        lab: {
          title: 'A power resistor on a heat sink',
          at: 2,
          intro: 'Come to the test bench. Priyanka has bolted a 15 W power resistor to a finned heat sink, with a small fan beside it. The room is 22°C.',
          steps: [
            {
              do: 'Run it with the fan off for twenty minutes',
              see: 'The sink’s base settles at 85°C. Priyanka writes it down: a 63 K rise for 15 W.',
            },
            {
              do: 'Switch the fan on and wait again',
              ask: 'Now the base settles at 45°C. What is R_sa with the fan running?',
              replies: ['About 1.5 K/W', 'About 4.2 K/W', 'About 3.0 K/W'],
              right: 0,
              why: 'R_sa = (45 − 22) / 15 = 1.53 K/W. With the fan off it was 63 / 15 = 4.2 K/W. The same metal, nearly three times better with moving air.',
            },
            {
              do: 'Remount it with no thermal paste',
              see: 'The resistor’s case now reads 53°C against the sink’s 45°C. With paste it was 47°C. The dry joint’s R_cs went from 0.13 to 0.53 K/W.',
            },
            {
              do: 'Compare it with the heat sink’s datasheet',
              see: 'The datasheet curve says 1.4 K/W at this airflow. The bench says 1.53. Close: datasheets are measured in ideal conditions, so trust them a little less.',
            },
          ],
          record: 'In your own words: why did the fan and the paste each change the temperature so much?',
          after: 'Testing like this, on a bench before the product ships, is a normal part of a thermal engineer’s week.',
        },
      },
      {
        check: {
          ask: 'A technician skips the thermal paste because the chip and sink are “touching anyway.” What happens?',
          replies: ['Nothing, metal touches metal', 'The chip runs cooler', 'Air fills the tiny gaps, R_cs rises, and the chip runs hotter', 'The fan speeds up'],
          right: 2,
          why: 'Real surfaces touch only at high points. Air, a poor conductor, fills the rest. Paste or a pad fills those gaps and can cut the contact resistance severalfold.',
        },
      },
      {
        solve: {
          title: 'Size the heat sink',
          prompt: 'A chip makes 12 W. Tj,max = 125°C and your team designs to 15 K below it. R_jc = 1.2 K/W, R_cs = 0.3 K/W, and the air near the chip reaches 50°C. What is the largest R_sa you can accept, in K/W?',
          answer: 3.5,
          tolerance: 0.03,
          unit: 'K/W',
          hints: [
            'Design to 125 − 15 = 110°C. The total allowed resistance is (110 − 50) / 12.',
            'That is 5.0 K/W. Take away R_jc and R_cs: 5.0 − 1.2 − 0.3.',
          ],
          solution: 'Design Tj = 110°C. R_total = (110 − 50) / 12 = 5.0 K/W. R_sa = 5.0 − 1.2 − 0.3 = 3.5 K/W or less, read at the real airflow.',
          after: 'Right. Then you pick a sink whose datasheet shows 3.5 or less at your airflow, and you test it.',
        },
      },
      {
        say: 'On the job you use a few common tools. A spreadsheet holds the budget. Thermocouples and a thermal camera check it on the bench.',
        board: {
          title: 'The tools of the trade',
          lines: [
            'Datasheets: the chip’s and the heat sink’s',
            'A spreadsheet: the resistance budget',
            'Thermocouples and a thermal camera: the bench test',
            'CFD software (Icepak, Flotherm): the whole box',
          ],
        },
      },
      { say: 'For a whole box full of parts and airflow, engineers run CFD software such as Ansys Icepak or Simcenter Flotherm.' },
      { say: 'The software does not replace the hand budget. You do the budget first, so you know when the simulation is wrong.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the email to your manager in three or four sentences: the answer, the margin, and what you assumed.',
          example: 'With a heat sink of 2.6 K/W or better at our airflow, the processor stays at or under 95°C, 10 K below its limit. I assumed 45°C air in the box and a 0.2 K/W pad. I suggest a bench test to confirm.',
        },
      },
      { say: 'Notice the email gives the number, the margin and the assumptions. A manager can act on that, and can see what to check if things change.' },
      { say: 'Never round a result in your favor or hide a thin margin. An overheated product can fail in a customer’s hands. Say what you know and what you do not.' },
    ],
    recap: [
      'Heat leaves a chip through a series chain: Tj = T_air + P(R_jc + R_cs + R_sa). Never let Tj pass the datasheet’s limit.',
      'θ_JA from a datasheet compares packages on a standard test board; for your design, build your own chain.',
      'Size the sink from a budget with a margin, and read R_sa at your real airflow.',
      'Report the answer, the margin and the assumptions, plainly and honestly.',
    ],
    words: [
      { term: 'junction temperature', means: 'the temperature of the working silicon inside a chip; its datasheet sets a maximum' },
      { term: 'datasheet', means: 'the maker’s document for a part, giving its ratings, limits and test data' },
      { term: 'thermal interface material', means: 'a paste or pad that fills the air gaps between a part and its heat sink' },
      { term: 'contact resistance', means: 'the extra resistance where two solid surfaces touch only at high points' },
      { term: 'thermal budget', means: 'the total resistance allowed from junction to air, shared out along the chain' },
      { term: 'CFD', means: 'computational fluid dynamics: software that solves the flow and heat in a whole design' },
    ],
    homework: {
      deed: 'Size a heat sink from a real datasheet and write it up as an email',
      how: '1. Search online for the datasheet of a common voltage regulator, such as the LM7805 or LM317, in a TO-220 package.\n2. Find its maximum junction temperature and its junction-to-case resistance (R_θJC or θJC).\n3. Assume it turns 5 W into heat, a thermal pad of 0.5 K/W, and 40°C air. Design to 15 K below the limit and find the largest R_sa you can accept.\n4. Find one real heat sink online whose datasheet meets it at still air or with a fan, and note its part number.\n5. Write it as a four-sentence email: the answer, the margin, the assumptions, the sink. Save it. Paper only: build nothing that plugs into the wall.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'me302-10',
    title: 'On the Job: The Heat Loss of a House',
    minutes: 14,
    goals: [
      'Work in the U.S. building units: R-value, U-factor and Btu per hour',
      'Find a wall’s or a window’s heat loss at design conditions',
      'Estimate a year’s heat loss and its cost from degree-days',
    ],
    steps: [
      {
        say: 'Today’s case: a homeowner hires an energy auditor and asks, “Where is my heat going, and what is worth fixing first?” You are the auditor.',
        board: {
          title: 'ME 302 · Lesson 10: A house',
          lines: [
            'The units of the trade: R, U and Btu/h',
            'Layers in series, the same as lesson 1',
            'Heat loss on the coldest design day',
            'A year’s loss from heating degree-days',
            'What the code requires: check your state',
          ],
        },
      },
      { say: 'Builders in the U.S. do not use watts and kelvins. They use Btu per hour, square feet and degrees Fahrenheit. The physics is the same.' },
      {
        say: 'An R-value on a bag of insulation is a resistance per square foot. U is one over the total R. Then the heat loss is U times area times ΔT.',
        board: {
          title: 'Building units in the U.S.',
          lines: [
            'R in ft²·°F·h/Btu.  R_US = 5.678 × R_SI',
            'Layers in series: R_total = R1 + R2 + …',
            'U = 1 / R_total, in Btu/(h·ft²·°F)',
            'Q = U × A × ΔT, in Btu/h',
            'Window labels give U; walls and roofs give R',
          ],
        },
      },
      {
        check: {
          ask: 'A European spec gives a wall insulation of R = 3.5 m²·K/W. About what R-value is that in U.S. units?',
          replies: ['R-3.5', 'R-0.6', 'R-35', 'R-20'],
          right: 3,
          why: 'R_US = 5.678 × R_SI = 5.678 × 3.5 = 19.9, so about R-20. Mixing the two systems is a common and costly mistake.',
        },
      },
      {
        say: 'Worked: a 2×4 wall. Add every layer, including the still air films on each face. Studs cut the real value further, so treat this as a best case.',
        board: {
          title: 'Worked: a 2×4 wall, through the insulation',
          lines: [
            'Inside film 0.68 + drywall 0.45 = 1.13',
            'Fiberglass batt R-13',
            'Sheathing 0.62 + siding 0.62 + outside film 0.17',
            'R_total = 15.5;  U = 1/15.5 = 0.065',
            '200 ft² at ΔT = 60°F: Q = 200 × 60 / 15.5 = 774 Btu/h',
          ],
        },
      },
      { say: 'The wood studs are a thermal bridge. They are only about R-1 per inch, so the whole wall, studs and all, comes out nearer R-11 or R-12.' },
      {
        solve: {
          title: 'One wall’s heat loss',
          prompt: 'A wall of 300 ft² has a total R of 15.5 ft²·°F·h/Btu. Inside is 70°F and the design outdoor temperature is 10°F. How much heat does it lose, in Btu/h?',
          answer: 1161,
          tolerance: 6,
          unit: 'Btu/h',
          hints: [
            'U = 1 / 15.5 = 0.0645. ΔT = 70 − 10 = 60°F.',
            'Q = U × A × ΔT = 300 × 60 / 15.5.',
          ],
          solution: 'Q = A × ΔT / R = 300 × 60 / 15.5 = 1,161 Btu/h. About 340 W.',
          after: 'About 1,160 Btu/h. Now you can rank every wall, window and ceiling by what it loses.',
        },
      },
      { say: 'Windows are the weak spot. A good double-pane window has U = 0.30, about R-3.3. Per square foot it loses four or five times what the wall does.' },
      { say: 'Air leaks often beat them all. Cold air slips in around doors, outlets, attic hatches and pipes, and warm air leaves through the top of the house.' },
      { say: 'Auditors find the leaks with a blower door, a fan that pulls air out of the house, and a thermal camera that shows the cold streaks.' },
      {
        check: {
          ask: 'The homeowner wants to fix the biggest loss first. Which is usually worth checking before buying new windows?',
          replies: ['Air sealing and attic insulation', 'Painting the walls darker', 'A bigger furnace', 'New curtains only'],
          right: 0,
          why: 'Sealing air leaks and topping up attic insulation cost little and often save the most. Windows lose a lot per square foot but cost a lot to replace.',
        },
      },
      {
        say: 'For a whole year, use heating degree-days: each day, how far the average outdoor temperature fell below 65°F, summed over the year.',
        board: {
          title: 'A year’s loss from degree-days',
          lines: [
            'Q_year = U × A × HDD × 24 h',
            'HDD: from NOAA or a weather site, for your town',
            '1 therm of natural gas = 100,000 Btu',
            'Fuel = Q_year / furnace efficiency',
            'Cost = fuel × your price per therm',
          ],
        },
      },
      {
        solve: {
          title: 'A window’s year',
          prompt: 'A house has 40 ft² of windows with U = 0.30 Btu/(h·ft²·°F), in a town with 6,000 heating degree-days (°F·day) a year. How much heat do the windows lose in a year, in therms (1 therm = 100,000 Btu)?',
          answer: 17.28,
          tolerance: 0.1,
          unit: 'therms',
          hints: [
            'Q_year = U × A × HDD × 24 = 0.30 × 40 × 6,000 × 24 Btu.',
            'That is 1,728,000 Btu. Divide by 100,000.',
          ],
          solution: 'Q_year = 0.30 × 40 × 6,000 × 24 = 1,728,000 Btu = 17.28 therms. With a 95% furnace that is 18.2 therms of gas.',
          after: 'About seventeen therms. At a typical gas price that is a modest bill, which tells the homeowner where not to spend first.',
        },
      },
      { say: 'Minimum insulation levels are set by the energy code. Most states adopt a version of the IECC, by climate zone, but editions differ. Check your state.' },
      { say: 'Professionals size a furnace with ACCA Manual J, the industry’s load method. It adds up every surface and air leak the way you just did.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain to the homeowner, in plain words, how you worked out what one wall costs them in heat each year.',
          look: ['R-value', 'layers', 'U', 'area', 'degree-days', 'therm'],
          model: 'I added the R-values of every layer of the wall, then took U as one over the total. The wall’s heat loss is U times its area times the temperature difference; over a year I used your town’s degree-days, and turned the Btu into therms of gas.',
        },
      },
      { say: 'Good. Plain words win the client’s trust. Next time: a heat exchanger in a plant, and a decision with real money behind it.' },
    ],
    recap: [
      'In U.S. building work R is in ft²·°F·h/Btu (5.678 × R_SI); layers add, and U = 1/R_total.',
      'Q = U A ΔT in Btu/h at the design day; a year’s loss is U A × HDD × 24, and 1 therm = 100,000 Btu.',
      'Studs, windows and air leaks often lose more than the label suggests: find them before spending.',
      'Codes set the minimums by climate zone; most states use a version of the IECC, so check your state.',
    ],
    words: [
      { term: 'R-value', means: 'a layer’s thermal resistance per unit area; in the U.S. in ft²·°F·h/Btu' },
      { term: 'U-factor', means: 'the heat flow per unit area per degree through a wall or window, 1/R_total' },
      { term: 'thermal bridge', means: 'a more conductive path, such as a stud, that lets heat bypass insulation' },
      { term: 'heating degree-days', means: 'the yearly sum of how far each day’s mean temperature fell below 65°F' },
      { term: 'therm', means: 'a unit of heat, 100,000 Btu, used to bill natural gas in the U.S.' },
      { term: 'blower door', means: 'a fan set in a doorway to depressurize a house and measure its air leaks' },
    ],
    homework: {
      deed: 'Estimate the heat loss of one room’s walls and windows',
      how: '1. Pick one room. Measure its outside walls and its windows with a tape measure, in square feet.\n2. Take R-13 for a 2×4 wall (R-19 for a 2×6), adding about 2.5 for the other layers, or use a known value. For windows take U = 0.30 for double pane, 1.0 for single pane, or read the NFRC label if one is left on.\n3. Find your town’s design temperature or use 10°F, and compute each surface’s Btu/h at 70°F inside.\n4. Look up your town’s yearly heating degree-days and find the room’s yearly loss in therms.\n5. Write a small table and one line naming the biggest loss. Stay out of the attic and crawlspace for this.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'me302-11',
    title: 'On the Job: Will This Oil Cooler Do?',
    minutes: 14,
    goals: [
      'Rate an existing heat exchanger with the effectiveness–NTU method',
      'Allow for fouling, the dirt that builds up in service',
      'Make a yes-or-no call for a plant manager, with the reasons',
    ],
    steps: [
      {
        say: 'Today’s case: the plant manager has a used oil cooler in the spares room. “Can it hold our hydraulic oil under 40°C? Yes or no by Friday.”',
        board: {
          title: 'ME 302 · Lesson 11: Rating an exchanger',
          lines: [
            'Sizing: you know the temperatures, find the area',
            'Rating: you know the area, find the temperatures',
            'The tool for rating: effectiveness and NTU',
            'Fouling: the exchanger as it will be, not as new',
          ],
        },
      },
      { say: 'In lesson 4 you sized an exchanger with the log mean ΔT. That works when you know all four temperatures. Here you do not know the outlets.' },
      { say: 'So engineers rate it with the effectiveness–NTU method. It asks: of the most heat this exchanger could ever move, what share does it move?' },
      {
        say: 'The most heat possible is the weaker stream, C_min, taken through the whole temperature span. NTU measures how big the exchanger is.',
        board: {
          title: 'Effectiveness–NTU',
          lines: [
            'C = ṁ cp for each stream;  Cr = C_min / C_max',
            'Q_max = C_min × (Th,in − Tc,in)',
            'NTU = UA / C_min',
            'Counterflow: ε = (1 − e^(−N(1−Cr))) / (1 − Cr e^(−N(1−Cr)))',
            'Q = ε × Q_max.  If one side boils: ε = 1 − e^(−NTU)',
          ],
        },
      },
      {
        check: {
          ask: 'Why is Q_max based on C_min, the stream with the smaller flow times heat capacity?',
          replies: ['It is the stream that changes temperature most, so it would reach the other’s inlet first', 'It is always the hot stream', 'It carries the most heat', 'It is cheaper to pump'],
          right: 0,
          why: 'The stream with the smaller C changes temperature most for the same heat. In an endless counterflow exchanger it would reach the other inlet’s temperature first.',
        },
      },
      {
        say: 'Worked: oil at C = 2,000 W/K enters at 90°C. Water at C = 4,000 W/K enters at 20°C. The nameplate area and clean U give UA = 4,000 W/K.',
        board: {
          title: 'Worked: the cooler when clean',
          lines: [
            'C_min = 2,000 (oil), Cr = 0.5, NTU = 4,000/2,000 = 2',
            'ε = (1 − e^(−1)) / (1 − 0.5 e^(−1)) = 0.775',
            'Q = 0.775 × 2,000 × (90 − 20) = 108 kW',
            'Oil out = 90 − 108,000/2,000 = 35.8°C. Passes',
            'Water out = 20 + 108,000/4,000 = 47.1°C',
          ],
        },
      },
      { say: 'Notice the order: C_min first, then Cr and NTU, then ε, then Q, then the outlets. Write each down with its unit, and the slips stay away.' },
      { say: 'It passes when clean. But an exchanger is not clean for long. Scale, rust, oil film and slime coat its walls. We call that fouling.' },
      {
        say: 'Fouling adds a resistance in series on each side. Standards such as TEMA list typical values, and designers add them before they trust a U.',
        board: {
          title: 'Fouling: the exchanger in service',
          lines: [
            '1/U_dirty = 1/U_clean + R_f  (R_f in m²·K/W)',
            'Typical R_f: 0.0001–0.0009 for each side',
            'Ours: U_clean 1,000, R_f total 0.0003',
            'U_dirty = 769; UA = 3,080; NTU = 1.54; ε = 0.70',
            'Oil out = 41.1°C. Fails once fouled',
          ],
        },
      },
      {
        solve: {
          title: 'The fouled coefficient',
          prompt: 'A clean exchanger has U = 1,000 W/(m²·K). In service it gains a total fouling resistance of 0.0003 m²·K/W. What is its fouled U, in W/(m²·K)?',
          answer: 769,
          tolerance: 4,
          unit: 'W/(m²·K)',
          hints: [
            'Resistances in series add. 1/U_clean = 0.001 m²·K/W.',
            '1/U_dirty = 0.001 + 0.0003 = 0.0013. Take one over it.',
          ],
          solution: '1/U_dirty = 1/1,000 + 0.0003 = 0.0013 m²·K/W, so U_dirty = 769 W/(m²·K), 23% below clean.',
          after: 'A thin film cost almost a quarter of the U. That is why exchangers are cleaned on a schedule.',
        },
      },
      {
        lab: {
          title: 'Rating a small plate exchanger',
          intro: 'Come to the demonstration table. Here is a small brazed plate exchanger, with hot and cold water hoses, flowmeters and four thermometers.',
          steps: [
            {
              do: 'Set the hot side to 0.05 kg/s, the cold to 0.10 kg/s',
              see: 'Hot water enters at 60°C and leaves at 36°C. Cold water enters at 15°C and leaves at 27°C. They flow in opposite directions.',
            },
            {
              do: 'Check the energy balance',
              see: 'Hot side: 0.05 × 4,180 × 24 = 5,016 W. Cold side: 0.10 × 4,180 × 12 = 5,016 W. They agree, so the readings can be trusted.',
            },
            {
              do: 'Find the effectiveness',
              ask: 'C_min = 0.05 × 4,180 = 209 W/K, and the span is 60 − 15 = 45 K. What is ε?',
              replies: ['About 0.53', 'About 0.27', 'About 0.80'],
              right: 0,
              why: 'Q_max = 209 × 45 = 9,405 W. ε = 5,016 / 9,405 = 0.53. Working the counterflow formula backward gives NTU ≈ 0.9, so UA ≈ 190 W/K.',
            },
            {
              do: 'Halve the cold water’s flow and read again',
              see: 'Now Cr = 1. The hot water leaves warmer, at 40°C, and the cold leaves at 35°C. Less cold flow means less heat moved.',
            },
          ],
          record: 'In your own words: why do you check the energy balance before you trust an exchanger test?',
          after: 'Field engineers do exactly this on plant exchangers, from the installed gauges, to see when one needs cleaning.',
        },
      },
      {
        solve: {
          title: 'A condenser heats water',
          prompt: 'Steam condenses at 110°C on one side of an exchanger, so Cr = 0. Water with C = 1,500 W/K enters the other side at 50°C. UA = 2,250 W/K. Using ε = 1 − e^(−NTU), how much heat does it move, in kW?',
          answer: 69.9,
          tolerance: 0.4,
          unit: 'kW',
          hints: [
            'NTU = UA / C_min = 2,250 / 1,500 = 1.5. ε = 1 − e^(−1.5).',
            'ε = 1 − 0.223 = 0.777. Q = 0.777 × 1,500 × (110 − 50) W.',
          ],
          solution: 'NTU = 1.5, ε = 1 − e^(−1.5) = 0.777. Q = 0.777 × 1,500 × 60 = 69,900 W = 69.9 kW. The water leaves at 50 + 69,900 / 1,500 = 96.6°C.',
          after: 'Seventy kilowatts. With one side condensing, the formula is short and the answer is quick.',
        },
      },
      {
        check: {
          ask: 'The cooler passes clean (35.8°C) and fails fouled (41.1°C). What do you tell the plant manager?',
          replies: ['Yes, it passes', 'No, it fails', 'Not as is: it works clean, but needs more area or frequent cleaning to stay under 40°C', 'Run the oil hotter'],
          right: 2,
          why: 'Both facts matter. Give the manager the choice: a bigger unit, a second one in series, colder water, or cleaning often enough that fouling never builds up.',
        },
      },
      { say: 'In industry, exchangers are designed in programs such as HTRI or Aspen EDR, and a pressure vessel follows the ASME code. Your hand rating checks them.' },
      { say: 'Always check the pressure drop, too. A cooler that cools well but chokes the pump is no answer.' },
      { say: 'And put the recommendation in writing, with the clean and the fouled results side by side. Then the manager sees why, not just what.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words how you rate an existing exchanger, and why you must allow for fouling.',
          look: ['C_min', 'NTU', 'effectiveness', 'Q_max', 'fouling', 'U'],
          model: 'Find each stream’s C and the smaller, C_min. NTU = UA/C_min, and with Cr the formula gives ε. Then Q = ε C_min times the inlet span, and the outlets follow. Fouling lowers U in service, so rate it dirty too.',
        },
      },
      { say: 'Good. Next lesson: a bare steam pipe, a burn risk and a budget, and a short report that gets it fixed.' },
    ],
    recap: [
      'Rating (area known, outlets unknown) uses ε–NTU: NTU = UA/C_min, Q = ε C_min (Th,in − Tc,in).',
      'When one side boils or condenses, Cr = 0 and ε = 1 − e^(−NTU).',
      'Fouling adds resistance: 1/U_dirty = 1/U_clean + R_f. Rate the exchanger as it will be in service.',
      'Check the energy balance on any test, and the pressure drop on any design.',
    ],
    words: [
      { term: 'effectiveness (ε)', means: 'the heat an exchanger moves divided by the most it could possibly move' },
      { term: 'NTU', means: 'number of transfer units, UA/C_min: a measure of an exchanger’s size' },
      { term: 'heat capacity rate (C)', means: 'a stream’s mass flow times its specific heat, in W/K' },
      { term: 'fouling', means: 'scale, rust, slime or film that builds up on exchanger walls and adds resistance' },
      { term: 'rating', means: 'finding how an existing exchanger will perform, as opposed to sizing a new one' },
      { term: 'TEMA', means: 'the Tubular Exchanger Manufacturers Association, whose standards cover shell-and-tube exchangers' },
    ],
    homework: {
      deed: 'Rate a real home heat recovery ventilator from its published data',
      how: '1. Search the Home Ventilating Institute’s certified products directory, or a maker’s website, for one heat recovery ventilator (HRV).\n2. Write down its airflow in CFM and its sensible recovery efficiency (SRE), the trade’s version of effectiveness.\n3. Take 70°F inside and 20°F outside. Find the heat it recovers: Q = 1.08 × CFM × ΔT × SRE, in Btu/h.\n4. Multiply by 24 hours and divide by 100,000 to find the therms it saves on such a day.\n5. Write a half-page spec note: the model, the numbers, your result, and one question you would ask the maker.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'me302-12',
    title: 'On the Job: A Bare Steam Pipe, Safety and Cost',
    minutes: 14,
    goals: [
      'Judge a hot surface against a common touch-safety limit',
      'Work out what insulating a pipe saves in a year, and its payback',
      'Write a short report that a manager can approve',
    ],
    steps: [
      {
        say: 'Last case of the unit. A supervisor writes: “Thirty meters of bare steam pipe run through the pump room. People brush past it. Should we insulate?”',
        board: {
          title: 'ME 302 · Lesson 12: A bare steam pipe',
          lines: [
            'Two questions: is it safe, and is it costly?',
            'Touch safety: a common surface limit',
            'Heat lost, bare and insulated',
            'Savings and payback',
            'The report that gets it done',
          ],
        },
      },
      { say: 'The pipe is 100 mm steel, 114 mm across outside, carrying steam at 150°C. The room is 25°C. The plant runs about 8,000 hours a year.' },
      { say: 'Start with safety. Bare metal at 150°C burns skin in well under a second. That alone is reason enough to act, whatever the money says.' },
      {
        say: 'How hot is too hot? The guide ASTM C1055 links surface temperature and contact time to burns. Many firms design metal jackets to 60°C or less.',
        board: {
          title: 'Touch safety',
          lines: [
            'Metal at about 60°C (140°F): a burn in about 5 s',
            'Common design limit for jackets: 60°C or below',
            'Guide: ASTM C1055 (also ISO 13732-1)',
            'Until it is fixed: guards, signs, gloves',
          ],
        },
      },
      {
        check: {
          ask: 'Old pipe insulation in a building from before about 1980 is cracked and crumbling. What should the crew do?',
          replies: ['Rip it off and start fresh', 'Leave it alone and have it tested; only trained, licensed abatement crews remove asbestos', 'Sweep up the dust', 'Paint over it'],
          right: 1,
          why: 'Old pipe lagging often contains asbestos. Disturbing it releases fibers that cause lung disease. In the U.S. it must be tested and removed under EPA and OSHA rules.',
        },
      },
      {
        say: 'Now the heat. You found bare-pipe loss in lesson 5 and combined h in lesson 8. Here are the results for this pipe, per meter.',
        board: {
          title: 'Heat lost, per meter of pipe',
          lines: [
            'Bare: h_total ≈ 15, A = π × 0.114 = 0.358 m²',
            'Q = 15 × 0.358 × 125 = 670 W/m',
            '50 mm mineral wool, k = 0.045: about 55 W/m',
            'Saved: about 615 W/m, over 90%',
            'Jacket surface: about 33°C, safe to touch',
          ],
        },
      },
      { say: 'Insulating a steam pipe usually saves over ninety percent of its loss. The U.S. Department of Energy counts it among a plant’s quickest fixes.' },
      {
        say: 'Now the money. Heat lost times hours gives energy. The plant knows what a unit of steam heat costs it, here $0.03 per kWh.',
        board: {
          title: 'Savings and payback',
          lines: [
            'Saved: 615 W/m × 30 m = 18.5 kW',
            '18.5 kW × 8,000 h = 148,000 kWh a year',
            '× $0.03 = about $4,400 a year',
            'Installed cost: about $60/m × 30 m = $1,800',
            'Simple payback = 1,800 / 4,400 = 0.4 yr, 5 months',
          ],
        },
      },
      {
        solve: {
          title: 'What insulation saves',
          prompt: 'Insulating 25 m of steam pipe saves 500 W per meter. The line is hot 6,000 hours a year, and the plant’s steam heat costs $0.04 per kWh. How many dollars does it save a year?',
          answer: 3000,
          tolerance: 10,
          unit: 'dollars',
          hints: [
            'Power saved = 25 × 500 = 12,500 W = 12.5 kW.',
            'Energy = 12.5 kW × 6,000 h = 75,000 kWh. Multiply by $0.04.',
          ],
          solution: '25 m × 500 W/m = 12.5 kW. 12.5 × 6,000 = 75,000 kWh a year. 75,000 × $0.04 = $3,000 a year.',
          after: 'Three thousand dollars a year, for a job that costs a fraction of it. Managers like numbers like that.',
        },
      },
      {
        check: {
          ask: 'Insulation costs $2,400 installed and saves $3,000 a year. What is the simple payback?',
          replies: ['About 10 months', 'About 1.25 years', 'About 3 years', 'About 1 month'],
          right: 0,
          why: 'Payback = cost / yearly savings = 2,400 / 3,000 = 0.8 years, about 10 months. Turning the fraction upside down gives 1.25 years, a common slip.',
        },
      },
      {
        solve: {
          title: 'Is the jacket safe to touch?',
          prompt: 'An insulated steam pipe loses 60 W per meter. Its jacket is 0.214 m across, the room is 25°C, and the combined h on the jacket is 10 W/(m²·K). What is the jacket’s surface temperature, in °C?',
          answer: 33.9,
          tolerance: 0.3,
          unit: '°C',
          hints: [
            'The heat must leave the jacket’s outside: Q = h × A × (Ts − T_room), with A = π × 0.214 per meter.',
            'A = 0.672 m². Ts − 25 = 60 / (10 × 0.672).',
          ],
          solution: 'A = π × 0.214 × 1 = 0.672 m² per meter. ΔT = 60 / (10 × 0.672) = 8.9 K. Ts = 25 + 8.9 = 33.9°C, well under a 60°C touch limit.',
          after: 'Under 34°C. Warm, not dangerous. Both of the supervisor’s questions now have answers.',
        },
      },
      { say: 'The trade has a free tool for this: 3E Plus, from NAIMA, the insulation makers’ association in North America.' },
      { say: '3E Plus finds the insulation thickness that meets a surface temperature, and the heat lost and the payback for each thickness.' },
      { say: 'Now the report. Lead with the answer, then the numbers, then what you assumed. Keep it to one page. The decision-maker may read only the first lines.' },
      { pause: PAUSE },
      {
        code: {
          title: 'The recommendation',
          kind: 'write',
          prompt: 'Write the opening of your report to the supervisor: the recommendation, the safety reason, the yearly savings and the payback, in three to five sentences.',
          starter: 'I think maybe we could look at the pipe at some point.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Says to insulate', uses: 'insulat', flags: 'i' },
            { name: 'Gives the safety reason (burn or touch)', uses: 'burn|touch', flags: 'i' },
            { name: 'Gives a dollar figure', uses: '\\$\\s?[0-9]' },
            { name: 'Gives the payback', uses: 'payback|pays for itself|pay back', flags: 'i' },
            { name: 'No hedging with “maybe”', lacks: '\\bmaybe\\b', flags: 'i' },
          ],
          hints: [
            'Put the recommendation first: “I recommend insulating …”.',
            'Then one sentence each on the burn risk, the yearly savings in dollars, and the payback in months.',
          ],
          solution: 'I recommend insulating the 30 m of bare steam pipe in the pump room with 50 mm of mineral wool and a metal jacket. Today the pipe is at 150°C and can burn anyone who brushes it; the jacket would sit near 33°C. It would save about $4,400 a year in steam. At about $1,800 installed, the payback is about five months.',
          review: 'Leads with a clear recommendation; gives safety, savings and payback with numbers; plain and short.',
          after: 'Clear and short. A supervisor can sign that today.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the two questions every bare hot surface raises, and the numbers that answer each.',
          example: 'Is it safe? Find the surface temperature and compare it with a touch limit such as 60°C. Is it costly? Heat lost × hours × cost of heat, and payback = cost / yearly savings.',
        },
      },
      { say: 'Good. Be honest about the uncertain parts, such as the cost of steam or the hours. A range is fine. A made-up precision is not.' },
      { say: 'That ends the unit on the job. Next unit, your own project: you will design, build and test something that keeps heat in, at home.' },
    ],
    recap: [
      'Safety comes first: bare hot metal burns. Many firms keep touchable surfaces at or below 60°C, following ASTM C1055.',
      'Never disturb old pipe insulation that may contain asbestos: test it, and leave removal to licensed crews.',
      'Savings = power saved × hours × cost of heat. Simple payback = installed cost / yearly savings.',
      'Report the answer first, then the numbers and the assumptions, on one page.',
    ],
    words: [
      { term: 'personnel protection', means: 'insulation or guards that keep a hot surface cool enough not to burn anyone' },
      { term: 'jacket', means: 'the thin metal or plastic cover over pipe insulation' },
      { term: 'mineral wool', means: 'an insulation of spun rock or slag fibers, common on hot pipes' },
      { term: 'simple payback', means: 'how long the yearly savings take to repay the cost, ignoring interest' },
      { term: 'asbestos', means: 'a mineral fiber in much old insulation; breathing its dust causes serious lung disease' },
    ],
    homework: {
      deed: 'Check one hot-water pipe at home and write a one-page insulation memo',
      how: '1. Find a bare hot-water pipe near your water heater or under a sink. Do not touch the heater’s burner, wiring or valves, and do not disturb any old pipe wrap.\n2. Run the hot tap a minute, then hold a kitchen thermometer probe against the pipe under a folded cloth for a minute. Note the room temperature and the pipe’s outside diameter.\n3. With h_total = 10 W/(m²·K), find the loss per meter while hot, then for the length you see and the hours a day it stays hot.\n4. Price foam pipe sleeves for that length at a hardware store website.\n5. Write a one-page memo: the recommendation first, then the loss, the savings, the cost and the payback.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'me302-13',
    title: 'Project: Plan a Keep-Warm Container',
    minutes: 14,
    goals: [
      'Write the project’s requirement as a number you can test',
      'Turn that requirement into a largest allowed UA',
      'Predict a container’s heat loss with resistances before you build it',
    ],
    steps: [
      {
        say: 'Welcome to your project. Over four lessons you will design, build and test a container that keeps hot water hot. At the end you keep the report.',
        board: {
          title: 'ME 302 · Lesson 13: Plan the container',
          lines: [
            'The project: an insulated keep-warm container',
            'Step 1: a requirement, as a number',
            'Step 2: what that means for UA',
            'Step 3: a design, and a prediction on paper',
          ],
        },
      },
      { say: 'Why this project? It uses every part of the class: conduction through layers, convection and radiation outside, and the cooling curve in time.' },
      { say: 'And you can do it at home with a jar, a thermometer and things you already own. Your result will be real data, not a textbook number.' },
      { say: 'Safety first. Use hot tap water only, never boiling water. Use a jar or a bottle with a lid, and set it on a steady surface away from children.' },
      {
        say: 'Write the requirement first. Mine: half a liter of water, starting at 50°C in a 20°C room, stays above 40°C for at least two hours.',
        board: {
          title: 'The requirement: my sample',
          lines: [
            'Water: 0.5 kg, so mc = 0.5 × 4,180 = 2,090 J/K',
            'Start 50°C, room 20°C: θi = 30 K',
            'Above 40°C (θ = 20 K) for at least 2 h',
            'The lid stays closed. Room still, no drafts.',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a usable requirement for the project?',
          replies: ['It should keep things pretty warm', 'Water from 50°C stays above 40°C for 2 hours in a 20°C room', 'Better than a mug', 'Use good insulation'],
          right: 1,
          why: 'Only that one has numbers and a test you can run. The others can never be proven met or failed.',
        },
      },
      { say: 'Now turn it into a target for UA, the container’s total conductance: one over its total thermal resistance.' },
      { say: 'You know the lumped model from lesson 7. Water in a jar mixes itself as it cools, so it stays at nearly one temperature. The model fits.' },
      {
        say: 'Two hours to fall from θ = 30 to 20 sets the smallest time constant. The water’s mc over that τ sets the largest UA you can allow.',
        board: {
          title: 'From the requirement to UA',
          lines: [
            't = τ ln(θi/θ)  so  τ ≥ 7,200 / ln(30/20)',
            'τ ≥ 7,200 / 0.405 = 17,800 s, about 4.9 h',
            'τ = mc / UA  so  UA ≤ 2,090 / 17,800',
            'Target: UA ≤ 0.118 W/K',
          ],
        },
      },
      { say: 'Next, predict the bare jar. Mine is 8 cm across and 12 cm tall: about 0.04 m² of skin. Glass has ε near 0.9, so take h_total ≈ 10 from lesson 8.' },
      {
        solve: {
          title: 'The bare jar’s time constant',
          prompt: 'A bare jar holds 0.5 kg of water (c = 4,180 J/(kg·K)). Its UA, from h_total and its skin area, is 0.40 W/K. What is its time constant τ, in minutes?',
          answer: 87.1,
          tolerance: 0.9,
          unit: 'min',
          hints: [
            'τ = mc / UA. mc = 0.5 × 4,180 = 2,090 J/K.',
            'τ = 2,090 / 0.40 = 5,225 s. Divide by 60.',
          ],
          solution: 'τ = mc / UA = 2,090 / 0.40 = 5,225 s = 87.1 minutes. From 50°C it would drop below 40°C in 5,225 × ln(1.5) = 2,119 s, about 35 minutes.',
          after: 'About 87 minutes. Far from the 4.9 hours we need, so the bare jar fails. That is why we insulate.',
        },
      },
      {
        say: 'Now a design. Wrap the jar in 2 cm of insulation, such as folded fleece, bubble wrap or foam, with k near 0.04. Cap the lid the same way.',
        board: {
          title: 'Predict the insulated container',
          lines: [
            'Layer: L = 0.02 m, k ≈ 0.04, mean area ≈ 0.058 m²',
            'R_ins = L / (k A) = 0.02 / (0.04 × 0.058) = 8.6 K/W',
            'Outside film: 1 / (10 × 0.083 m²) = 1.2 K/W',
            'R_total ≈ 9.8 K/W, so UA ≈ 0.10 W/K',
            'Under 0.118: passes on paper, but only just',
          ],
        },
      },
      {
        check: {
          ask: 'The paper design gives UA = 0.10 against a target of 0.118. Should you call it done?',
          replies: ['Yes, it passes', 'No: the margin is thin, and lids, seams and bases leak more than the model says', 'No: start over', 'Yes, and skip the test'],
          right: 1,
          why: 'A 15% margin is thin for a model that ignores the lid, the seams and the base. Plan the test now, and keep a thicker layer in reserve.',
        },
      },
      {
        solve: {
          title: 'How long above 40°C?',
          prompt: 'Your container has UA = 0.12 W/K and holds 0.5 kg of water (mc = 2,090 J/K). It starts at 50°C in a 20°C room. How many hours until the water reaches 40°C?',
          answer: 1.96,
          tolerance: 0.03,
          unit: 'h',
          hints: [
            'τ = 2,090 / 0.12 = 17,417 s. θi = 30 K and θ = 20 K.',
            't = τ ln(30/20) = 17,417 × 0.405. Divide by 3,600 for hours.',
          ],
          solution: 'τ = 2,090 / 0.12 = 17,417 s. t = 17,417 × ln(1.5) = 17,417 × 0.4055 = 7,062 s = 1.96 h. Just short of two hours: UA must be under 0.118.',
          after: 'Just under two hours. A small change in UA moves the answer a lot, so measure carefully.',
        },
      },
      { say: 'Last, plan the test: what you will read, how often, and for how long. A table on paper or a spreadsheet tab, ready before the water is poured.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: write your requirement, the UA it allows, and your design with its predicted UA.',
          example: '0.5 L from 50°C stays above 40°C for 2 h in a 20°C room, so UA ≤ 0.118 W/K. Design: jar in 2 cm of fleece, lid capped. Predicted UA ≈ 0.10 W/K.',
        },
      },
      { say: 'Good. Your homework is this step, for your own container. Choose your own numbers; they do not have to match mine.' },
    ],
    recap: [
      'Write the requirement as a number with a test: a starting temperature, a limit and a time.',
      'From t = τ ln(θi/θ) and τ = mc/UA, the requirement sets the largest UA you can allow.',
      'Predict UA with resistances: the insulation layer and the outside film in series.',
      'A thin margin on paper means plan the test carefully and keep an improvement ready.',
    ],
    words: [
      { term: 'requirement', means: 'a target written as a number and a test that the design must meet' },
      { term: 'conductance (UA)', means: 'the heat a body loses per kelvin of difference, one over its total resistance' },
      { term: 'prediction', means: 'the result the model expects, written down before the test is run' },
      { term: 'margin', means: 'how far a design is inside its requirement, kept for what the model missed' },
    ],
    homework: {
      deed: 'Write your container’s requirement, its UA target and a paper prediction',
      how: '1. Choose a jar or bottle with a lid, and measure its height and diameter. Find its skin area in m².\n2. Write your requirement: how much water, the start temperature (hot tap water only, never boiling), the room temperature, the limit and the time.\n3. Find the largest UA it allows, from τ = t / ln(θi/θ) and UA = mc/τ.\n4. Predict the bare jar’s UA with h_total = 10, then choose an insulation you own and predict the insulated UA with resistances.\n5. Sketch the design, and draw an empty table for the test: time, water temperature, room temperature. Photograph the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'me302-14',
    title: 'Project: Build It and Measure the Cooling Curve',
    minutes: 14,
    goals: [
      'Run a fair cooling test, the same way each time',
      'Turn a table of readings into a time constant with a log plot',
      'Find the measured UA of the bare jar and the insulated container',
    ],
    steps: [
      {
        say: 'Last time you planned on paper. Today you build and measure. Data beats a model every time, as long as the test is fair.',
        board: {
          title: 'ME 302 · Lesson 14: Build and measure',
          lines: [
            'Build the container from your plan',
            'The baseline: the bare jar first',
            'A fair test: the same every time',
            'From readings to τ, and from τ to UA',
          ],
        },
      },
      { say: 'Build it as drawn. Wrap the insulation evenly, without squashing it. Squashed fleece or foam has less trapped air, and so conducts more.' },
      { say: 'Test the bare jar first. That baseline tells you whether your method works, and it shows how much the insulation really did.' },
      {
        say: 'Make the test fair. Change only one thing between runs, the insulation. Everything else stays the same.',
        board: {
          title: 'A fair test',
          lines: [
            'Same jar, same amount of water, same start temperature',
            'Same spot in the room, away from sun, vents and drafts',
            'Read the room temperature at the start and the end',
            'Swirl gently, then read at the same depth each time',
            'Keep the lid shut: lift it as little as you can',
          ],
        },
      },
      {
        check: {
          ask: 'You run the bare jar by a sunny window and the insulated one in a cool hallway. What is wrong with the comparison?',
          replies: ['Nothing', 'Two things changed at once, so you cannot tell which made the difference', 'The hallway is too dark', 'The jar is too small'],
          right: 1,
          why: 'The sun warmed one jar and the hallway changed the room temperature. Change one thing at a time, or the result means nothing.',
        },
      },
      { say: 'A probe thermometer with a cable, the kind sold for ovens and grills, is ideal. Feed its wire under the lid and tape the gap, so you never open it.' },
      {
        say: 'Read the bare jar every five minutes for an hour, and the insulated one every ten minutes for two hours or more. Write every reading at once.',
        board: {
          title: 'From readings to τ',
          lines: [
            'θ = T_water − T_room at each time',
            'y = ln(θi / θ): should be a straight line in t',
            'Spreadsheet: =LN(θi/θ), then =SLOPE(y, t)',
            'τ = 1 / slope;  UA = mc / τ',
          ],
        },
      },
      { say: 'Why the log? The cooling curve bends, but its logarithm is a straight line. A straight line is easy to fit and easy to check by eye.' },
      {
        lab: {
          title: 'Logging a jar on the bench',
          at: 2,
          intro: 'Come to the test bench. Priyanka is logging a jar of warm water with a thermocouple and a data logger, one reading every thirty seconds.',
          steps: [
            {
              do: 'Look at the first ten minutes of the log',
              see: 'At the very start the water drops faster than the rest of the curve. The cold glass and the probe are warming up and soaking up heat.',
            },
            {
              do: 'Plot ln(θi/θ) against time',
              see: 'After the first few minutes the points fall on a straight line. Priyanka drops the first five minutes before fitting.',
            },
            {
              do: 'Read the slope',
              ask: 'The fitted slope is 0.000198 per second. What is τ?',
              replies: ['About 5,050 s, 84 minutes', 'About 198 s', 'About 0.2 s'],
              right: 0,
              why: 'τ = 1 / slope = 1 / 0.000198 = 5,050 s, about 84 minutes. With mc = 2,090 J/K, UA = 2,090 / 5,050 = 0.41 W/K.',
            },
            {
              do: 'Lift the lid for a minute and watch the log',
              see: 'The curve kinks down. Steam and warm air escape with the lid off. One open lid ruins a few points, so she notes the time beside the data.',
            },
          ],
          record: 'In your own words: why drop the first few minutes, and why note anything unusual beside the data?',
          after: 'Logging, plotting, and writing notes beside the data: that is how every good test is run, in a lab or at home.',
        },
      },
      {
        solve: {
          title: 'The bare jar’s measured UA',
          prompt: 'A bare jar holds 0.5 kg of water (mc = 2,090 J/K). The room is 20°C. The water reads 50°C at the start and 41°C after 30 minutes. What is the jar’s UA, in W/K?',
          answer: 0.414,
          tolerance: 0.006,
          unit: 'W/K',
          hints: [
            'θi = 30 K and θ = 21 K after 1,800 s. τ = 1,800 / ln(30/21).',
            'ln(30/21) = 0.357, so τ = 5,047 s. UA = 2,090 / τ.',
          ],
          solution: 'θi = 30 K, θ = 21 K. τ = 1,800 / ln(30/21) = 1,800 / 0.3567 = 5,047 s. UA = 2,090 / 5,047 = 0.414 W/K.',
          after: 'Close to the paper’s 0.40. Your method works, so you can trust it on the insulated container.',
        },
      },
      {
        say: 'Keep a clean log. Every row has the clock time, the reading and a note column, so you can rebuild the test later.',
        board: {
          title: 'A clean test log',
          lines: [
            'Columns: clock time, minutes, water °C, room °C, note',
            'Write the reading the moment you take it',
            'Note doors, drafts, a lifted lid, the heating coming on',
            'Photograph the setup before you start',
          ],
        },
      },
      { say: 'A photo of the setup and a note column cost nothing, and they answer the questions a reader will ask about your result.' },
      { say: 'Use every reading, not just two. Two points give a τ; a line through twenty gives a τ you can trust, and shows a bad point when there is one.' },
      {
        check: {
          ask: 'Your log plot is straight except one reading that sits far off the line, just after you answered the door. What do you do?',
          replies: ['Delete it and say nothing', 'Keep the line as is and invent a reason', 'Note what happened and leave it out of the fit, saying so in the report', 'Start a new project'],
          right: 2,
          why: 'It is honest to exclude a point with a known cause, as long as you say which and why. Quietly deleting data that disagrees with you is not.',
        },
      },
      { say: 'Now run the insulated container the same way. Same water, same start, same spot. Only the wrap is new.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words how you get a container’s UA from a table of times and temperatures.',
          look: ['θ', 'room', 'ln', 'slope', 'τ', 'mc'],
          model: 'Subtract the room temperature to get θ. Plot ln(θi/θ) against time; it should be a straight line. Its slope is 1/τ. Then UA = mc/τ, with m the water’s mass and c its specific heat.',
        },
      },
      { say: 'Good. Keep the raw table and the plot. Next lesson you compare them with your prediction and make the container better.' },
    ],
    recap: [
      'Test the bare jar first: a baseline proves the method and shows what the insulation did.',
      'Change one thing at a time; keep the lid shut, the spot the same, and read the room temperature.',
      'Plot ln(θi/θ) against time: τ = 1/slope, and UA = mc/τ.',
      'Note anything unusual beside the data. Exclude a point only with a reason you report.',
    ],
    words: [
      { term: 'baseline', means: 'a first measurement without the change, to compare the change against' },
      { term: 'fair test', means: 'a test where only one thing changes between runs' },
      { term: 'data logger', means: 'a device that records a sensor’s readings at set times' },
      { term: 'curve fit', means: 'the line or curve that best matches a set of measured points' },
      { term: 'outlier', means: 'a reading far from the rest, often from a known disturbance' },
    ],
    homework: {
      deed: 'Build your container and log a bare run and an insulated run',
      how: '1. Build the insulated container from your plan.\n2. Bare run: fill the jar with your amount of hot tap water (never boiling). Read the water every 5 minutes for an hour, and the room at the start and end.\n3. Insulated run: the same water, start and spot. Read every 10 minutes for at least two hours.\n4. In a spreadsheet, compute θ and ln(θi/θ), fit the slope, and find τ and UA for each run.\n5. Save the sheet with both plots, and write down anything unusual that happened during the runs.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'me302-15',
    title: 'Project: Find the Leaks and Make It Better',
    minutes: 14,
    goals: [
      'Compare the measured UA with the prediction and explain the gap',
      'Find where the heat really leaves, and fix the worst place first',
      'Judge how sure your result is, and retest to confirm the fix',
    ],
    steps: [
      {
        say: 'You have a prediction and a measurement. Today you put them side by side, find out why they differ, and make the container better.',
        board: {
          title: 'ME 302 · Lesson 15: Check and improve',
          lines: [
            'Measured against predicted: how big is the gap?',
            'Where the heat really leaves',
            'How sure is the number?',
            'Fix the worst place first, then retest',
          ],
        },
      },
      { say: 'Here is my insulated run. The water started at 50°C in a 20°C room and read 44°C after one hour. Work out its UA as you did last lesson.' },
      {
        solve: {
          title: 'The insulated container’s UA',
          prompt: 'An insulated container holds 0.5 kg of water (mc = 2,090 J/K) in a 20°C room. The water reads 50°C at the start and 44°C after 60 minutes. What is its measured UA, in W/K?',
          answer: 0.13,
          tolerance: 0.003,
          unit: 'W/K',
          hints: [
            'θi = 30 K and θ = 24 K after 3,600 s. τ = 3,600 / ln(30/24).',
            'ln(1.25) = 0.223, so τ = 16,133 s. UA = 2,090 / τ.',
          ],
          solution: 'τ = 3,600 / ln(30/24) = 3,600 / 0.2231 = 16,133 s, about 4.5 h. UA = 2,090 / 16,133 = 0.130 W/K.',
          after: 'About 0.13. The prediction was 0.10, so the real container leaks about 30% more, and it fails the 0.118 target.',
        },
      },
      { say: 'So the first wrap fails its target. That is not bad news. It is what tests are for, and now you know where to look.' },
      { say: 'A gap of thirty percent is normal for a first model. The model is not wrong; it is incomplete. Your job is to find what it left out.' },
      {
        say: 'The usual suspects, in a container like this one. Each is a heat path the simple model ignored or got too small.',
        board: {
          title: 'Where the extra heat goes',
          lines: [
            'The lid: often thinner, and capped last',
            'The base: pressed thin, and on a cold table',
            'Seams and gaps: warm air leaks out',
            'Squashed insulation: less trapped air, higher k',
            'The jar and the wrap soak up heat at the start',
          ],
        },
      },
      {
        lab: {
          title: 'Finding leaks with a thermal camera',
          at: 2,
          intro: 'Come to the test bench. Priyanka has a wrapped jar of warm water like yours, and a thermal camera. Let us see where the heat comes out.',
          steps: [
            {
              do: 'Look at the sides through the camera',
              see: 'The sides are even and only a degree or two above the room. The wrap is doing its job there.',
            },
            {
              do: 'Look at the top and the seam',
              see: 'The lid glows five degrees warmer than the sides, and a bright line runs down the seam where the wrap overlaps loosely.',
            },
            {
              do: 'Lift the jar and look at the table',
              see: 'A warm ring shows where it stood. Heat was conducting straight down through the squashed wrap into the table.',
            },
            {
              do: 'Choose the first fix',
              ask: 'Where should you add insulation first?',
              replies: ['The lid and the base, then tape the seam', 'More layers on the sides', 'Nowhere: paint it black'],
              right: 0,
              why: 'The sides are already cool, so more there gains little. Fix the hottest places first: the lid, the base and the seam.',
            },
          ],
          record: 'In your own words: why fix the hottest spots first, rather than adding more everywhere?',
          after: 'Energy auditors do exactly this on houses: a thermal camera, the hot spots, and the cheapest fix for the biggest loss first.',
        },
      },
      { say: 'No thermal camera at home? Feel the outside with the back of your hand: warm spots are leaks. Or tape a thermometer to each face for a minute.' },
      {
        say: 'Now, how sure is your number? A kitchen thermometer may be off by a degree. Over a short run, a small error makes a big one in UA.',
        board: {
          title: 'How sure is UA?',
          lines: [
            'One hour, θ = 24 K: UA = 0.130',
            'If θ was really 23 K: UA = 0.154',
            'If θ was really 25 K: UA = 0.106',
            'A 1-degree error moves UA by almost 20%',
            'Cure: run longer, so θ falls further',
          ],
        },
      },
      {
        check: {
          ask: 'Why does running the insulated test for four hours instead of one give a surer UA?',
          replies: ['The water gets hotter', 'The temperature falls further, so a 1-degree error is a smaller share of the change', 'The thermometer warms up', 'It does not matter'],
          right: 1,
          why: 'In one hour the water fell only 6 degrees, so one degree is a sixth of the signal. Over four hours it falls far more, and the same error matters much less.',
        },
      },
      {
        say: 'My fixes: a thick folded cap on the lid, a cork pad under the base, and the seam taped shut. Cheap, quick, and aimed at the hot spots.',
        board: {
          title: 'The fixes, worst place first',
          lines: [
            'Lid: a thick folded cap, held on with a band',
            'Base: a cork pad between the jar and the table',
            'Seam: overlapped and taped shut',
            'Sides: left alone; they were already cool',
          ],
        },
      },
      { say: 'Make one round of fixes, not ten. If you change everything at once, you will not know which change mattered.' },
      { say: 'Then retest: the same water, the same start, the same spot. A fix you have not measured is only a hope.' },
      {
        solve: {
          title: 'After the fix',
          prompt: 'After the fixes, the container’s measured time constant is 22,000 s. It starts at 50°C in a 20°C room. What does the water read after 2 hours, in °C?',
          answer: 41.6,
          tolerance: 0.2,
          unit: '°C',
          hints: [
            'θ = θi e^(−t/τ), with θi = 30 K and t = 7,200 s.',
            't/τ = 7,200 / 22,000 = 0.327, and e^(−0.327) = 0.721. θ = 30 × 0.721.',
          ],
          solution: 'θ = 30 × e^(−7,200/22,000) = 30 × 0.721 = 21.6 K. T = 20 + 21.6 = 41.6°C, above 40°C. UA = 2,090 / 22,000 = 0.095 W/K, under the 0.118 target.',
          after: 'It passes now, with a little room to spare. Write down both runs, before and after, side by side.',
        },
      },
      {
        check: {
          ask: 'After your fixes the container passes. Which report is honest?',
          replies: ['Show only the passing run', 'Show both runs, the gap from the model, what you changed and why', 'Say the first model was right', 'Round the numbers until they match'],
          right: 1,
          why: 'The failed first run and the fix are the most useful part of the story. They show you can test, find a cause and improve. Hiding them hides your skill.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: list the gap between your prediction and your test, its likely causes, your fixes, and the result after.',
          example: 'Predicted UA 0.10, measured 0.13: lid, base and seam leaked. Capped the lid, added a cork pad, taped the seam. Retest UA 0.095: passes.',
        },
      },
      { say: 'Notice what we did: model, test, compare, find the cause, fix, retest. Engineers run that loop on every product, from a phone to a power plant.' },
      { say: 'Good. Next lesson you finish it: a short report, a plot, and a way to talk about it in an interview.' },
    ],
    recap: [
      'A first model is usually incomplete: compare it with the test, and find what it left out.',
      'Find the hot spots, by camera or by hand, and fix the worst first: lids, bases and seams.',
      'A short run magnifies thermometer error. Run long enough for a big temperature drop.',
      'Retest after every fix, and report the failed run and the fix honestly.',
    ],
    words: [
      { term: 'model error', means: 'the gap between what a model predicts and what a test measures' },
      { term: 'thermal camera', means: 'a camera that shows surface temperature, so hot spots and leaks stand out' },
      { term: 'uncertainty', means: 'how far a measured result could be from the true value' },
      { term: 'retest', means: 'running the same test again after a change, to measure its effect' },
    ],
    homework: {
      deed: 'Find your container’s leaks, fix the worst, and retest it',
      how: '1. Compare your measured UA with your prediction, and write the gap in percent.\n2. Fill it with hot tap water (never boiling) and, after ten minutes, feel each face with the back of your hand, or tape a thermometer to it. List the warm spots.\n3. Fix the worst one or two: more insulation on the lid or base, a pad underneath, tape on the seams.\n4. Retest exactly as before, for at least two hours, and find the new UA.\n5. Add both runs to your spreadsheet and write three lines: what leaked, what you changed, and the result.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'me302-16',
    title: 'Project: Finish, Report and Show It',
    minutes: 14,
    goals: [
      'Write a one-page test report with a plot and a results table',
      'Describe the project in a résumé line and in an interview',
      'Choose what to learn next in heat transfer',
    ],
    steps: [
      {
        say: 'Last lesson of the class. You designed, built, tested and improved a real thing. Today you finish it, so other people can see what you did.',
        board: {
          title: 'ME 302 · Lesson 16: Finish and show',
          lines: [
            'The one-page test report',
            'The numbers that tell the story',
            'A résumé line and an interview answer',
            'What to learn next',
          ],
        },
      },
      { say: 'Engineers report tests in a set order, so a reader always knows where to look. Use it here, and you will use it for the rest of your career.' },
      {
        say: 'One page, in this order. The result goes near the top: many readers stop after the first few lines.',
        board: {
          title: 'A one-page test report',
          lines: [
            'Goal: the requirement, with its numbers',
            'Method: the setup, the photo, how you measured',
            'Results: a table and the log plot, both runs',
            'Discussion: model against test, the fixes, uncertainty',
            'Conclusion: passes or fails, and what next',
          ],
        },
      },
      { say: 'Lead the results with the numbers that tell the story: the requirement, the prediction, the first test and the final test.' },
      {
        say: 'Here is my results table. Notice one number that a reader understands at once: how much longer the water stays hot.',
        board: {
          title: 'My results',
          lines: [
            'Bare jar: τ = 5,050 s, UA = 0.41 W/K',
            'First wrap: τ = 16,100 s, UA = 0.13 (fails)',
            'Improved: τ = 22,000 s, UA = 0.095 (passes)',
            'Above 40°C: 34 min bare, about 2.5 h improved',
          ],
        },
      },
      {
        solve: {
          title: 'How much better?',
          prompt: 'The bare jar had τ = 5,047 s. The improved container has τ = 22,000 s, with the same water. How many times longer does the improved one take to cool between the same two temperatures?',
          answer: 4.36,
          tolerance: 0.05,
          unit: 'times',
          hints: [
            'The time between two temperatures is t = τ ln(θi/θ). The ln part is the same for both.',
            'So the ratio of the times is the ratio of the τs: 22,000 / 5,047.',
          ],
          solution: 'With the same θi and θ, t is proportional to τ. 22,000 / 5,047 = 4.36 times longer.',
          after: 'More than four times longer. That one number is the headline of your report.',
        },
      },
      {
        solve: {
          title: 'Minutes above 40°C',
          prompt: 'The improved container (τ = 22,000 s) starts at 50°C in a 20°C room. How many minutes does the water stay above 40°C?',
          answer: 148.7,
          tolerance: 1,
          unit: 'min',
          hints: [
            't = τ ln(θi/θ), with θi = 30 K and θ = 20 K.',
            't = 22,000 × ln(1.5) = 22,000 × 0.4055 s. Divide by 60.',
          ],
          solution: 't = 22,000 × ln(30/20) = 22,000 × 0.4055 = 8,920 s = 148.7 minutes, about 2.5 hours. The requirement was 2 hours, so it passes with about 29 minutes to spare.',
          after: 'Two and a half hours against a two-hour target. A pass with a margin you measured, not guessed.',
        },
      },
      {
        check: {
          ask: 'Which plot best shows your result in the report?',
          replies: ['A pie chart of the materials', 'ln(θi/θ) against time for the bare, first and improved runs, on one set of axes', 'A photo of the thermometer', 'Only the final reading'],
          right: 1,
          why: 'Three straight lines on one plot show the method and the result at once. The flatter the line, the longer the time constant.',
        },
      },
      {
        say: 'Now the résumé. One line: what you did, the method, and a number. Verbs like designed, predicted, measured and improved.',
        board: {
          title: 'On a résumé, in a portfolio',
          lines: [
            'What you did, the method, the result in numbers',
            'Designed and tested an insulated container …',
            '… predicted heat loss with a resistance model …',
            '… and cut the cooling rate 4.4× in measured tests',
            'Portfolio: the report, the plot, the photos',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one or two sentences for your résumé about this project: what you designed, how you predicted it, how you tested it, and a number from the result.',
          starter: 'I did a project with a jar and some towels.',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: '15 to 50 words', words: [15, 50] },
            { name: 'Says how you predicted it (model or predict)', uses: 'model|predict', flags: 'i' },
            { name: 'Says you measured or tested it', uses: 'measur|test', flags: 'i' },
            { name: 'Has a number from the result', uses: '[0-9]' },
          ],
          hints: [
            'Start with a strong verb: “Designed and tested …”.',
            'Add the method (“predicted heat loss with a thermal resistance model”) and one measured number (“4.4 times slower cooling”).',
          ],
          solution: 'Designed and tested an insulated keep-warm container; predicted its heat loss with a thermal resistance model and measured it from cooling curves, improving the design until it held water above 40°C for 2.5 hours, 4.4 times longer than bare.',
          review: 'A strong verb, the method, a measured number, and short enough to read in five seconds.',
          after: 'That line invites the question “Tell me about that project.” Which is exactly what you want.',
        },
      },
      { say: 'In an interview, tell it as a short story: the situation, the task, what you did, and the result. Many interviewers call that STAR.' },
      { say: 'The best part of the story is the failed first wrap. “My model was 30% off, so I found the leaks with a test and fixed them.” That is engineering.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Tell me about your heat transfer project, as you would in an interview, in four or five sentences.',
          look: ['requirement', 'model', 'measured', 'UA', 'improved', 'result'],
          model: 'I set a requirement: water from 50°C stays above 40°C for two hours. I predicted the UA with a resistance model, built the container and measured its cooling curve. It leaked 30% more than predicted, so I found the leaks and fixed them. The final version held for 2.5 hours.',
        },
      },
      {
        say: 'What next? The standard textbook is Fundamentals of Heat and Mass Transfer, by Bergman, Lavine, Incropera and DeWitt. HVAC uses ASHRAE’s Handbook.',
        board: {
          title: 'What to learn next',
          lines: [
            'Textbook: Fundamentals of Heat and Mass Transfer',
            'Buildings and HVAC: the ASHRAE Handbook',
            'Simulation: CFD and FEA (Ansys, SolidWorks, COMSOL)',
            'In the U.S.: the FE exam, the first step to a PE license',
          ],
        },
      },
      { say: 'In the U.S., the FE exam is the first step toward a Professional Engineer license. Many take it in their last year of an engineering degree.' },
      {
        check: {
          ask: 'You want to model the airflow and heat inside a whole computer case, fans and all. Which tool fits?',
          replies: ['A single resistance chain', 'CFD software', 'A heating degree-day table', 'An R-value label'],
          right: 1,
          why: 'CFD solves the flow and the heat together across a whole geometry. The hand methods from this class are how you check that its answers make sense.',
        },
      },
      { say: 'Heat transfer opens doors: electronics cooling, HVAC and building energy, power plants, cars and batteries.' },
      { say: 'You can now size a wall, a heat sink, a fin, an exchanger and a pipe’s insulation, and test your own work. Well done. This class is complete.' },
    ],
    recap: [
      'A test report runs goal, method, results, discussion, conclusion, on one page, with the result near the top.',
      'Lead with one number a reader understands at once, such as “cools 4.4 times slower.”',
      'A résumé line has a verb, the method and a measured result; tell it in interviews as a short story, failures included.',
      'Next: the standard textbook, the ASHRAE Handbook, CFD tools and, in the U.S., the FE exam.',
    ],
    words: [
      { term: 'test report', means: 'a short document giving a test’s goal, method, results and conclusion' },
      { term: 'portfolio', means: 'a collection of your work, such as reports, plots and photos, to show employers' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'FE exam', means: 'the Fundamentals of Engineering exam, the first step toward a PE license in the U.S.' },
    ],
    homework: {
      deed: 'Write a one-page report on your container and show it to someone',
      how: '1. Write the report on one page: goal, method (with a photo), results (a table and the log plot of every run), discussion and conclusion.\n2. Put the headline number near the top, such as how many times longer the water stays hot.\n3. Write your résumé line and add it to your résumé or a portfolio page.\n4. Practice telling the project aloud in under two minutes, as situation, task, action and result.\n5. Show the report to a friend, family member or teacher, and write down one question they asked you.',
    },
  },

];

export const EXAM = [
  {
    ask: 'A slab has k = 0.5 W/(m·K), area 2 m² and thickness 0.1 m. It is 30 K hotter on one side. How much heat flows through it?',
    replies: ['30 W', '300 W', '3 W', '3,000 W'],
    right: 1,
    why: 'Q = kAΔT/L = 0.5 × 2 × 30 / 0.1 = 300 W. Check that the units work: W/(m·K) × m² × K ÷ m gives watts.',
  },
  {
    ask: 'Two layers in series have thermal resistances 0.1 and 0.4 K/W. The temperature difference across both is 25 K. What is the heat flow?',
    replies: ['250 W', '62.5 W', '50 W', '12.5 W'],
    right: 2,
    why: 'Series resistances add: 0.5 K/W. Q = 25 / 0.5 = 50 W. Using only one layer gives 250 or 62.5, as if the other layer did not resist at all.',
  },
  {
    ask: 'A surface at 60°C with 0.3 m² of area sits in 25°C air with h = 20 W/(m²·K). How much heat does it lose by convection?',
    replies: ['210 W', '420 W', '105 W', '21 W'],
    right: 0,
    why: 'Q = hAΔT = 20 × 0.3 × (60 − 25) = 210 W. The temperature difference is 35 K, not 60.',
  },
  {
    ask: 'Which value is the best guess for h of natural convection from a warm object into still room air?',
    replies: ['500 W/(m²·K)', '5,000 W/(m²·K)', '50,000 W/(m²·K)', '5 W/(m²·K)'],
    right: 3,
    why: 'Natural convection in air is weak: about 2–25 W/(m²·K). Hundreds or thousands are for pumped water, and tens of thousands for boiling.',
  },
  {
    ask: 'A correlation gives Nu = 100 for air (k = 0.026 W/(m·K)) over a 0.2 m plate. What is h?',
    replies: ['520 W/(m²·K)', '5.2 W/(m²·K)', '13 W/(m²·K)', '130 W/(m²·K)'],
    right: 2,
    why: 'Nu = hL/k, so h = Nu k / L = 100 × 0.026 / 0.2 = 13 W/(m²·K).',
  },
  {
    ask: 'A surface’s absolute temperature goes from 300 K to 450 K. By what factor does the radiation it emits grow?',
    replies: ['1.5', '5.1', '2.25', '3.0'],
    right: 1,
    why: 'Emission goes as T⁴, and (450/300)⁴ = 1.5⁴ = 5.06. Using 1.5 or 1.5² underestimates how fast radiation climbs.',
  },
  {
    ask: 'A surface with ε = 0.5 at 400 K sits in surroundings at 300 K. What is its net radiation per square meter?',
    replies: ['496 W/m²', '992 W/m²', '1,450 W/m²', '50 W/m²'],
    right: 0,
    why: 'q = 0.5 × 5.67×10⁻⁸ × (400⁴ − 300⁴) = 0.5 × 5.67×10⁻⁸ × 1.75×10¹⁰ ≈ 496 W/m². Forgetting ε gives 992.',
  },
  {
    ask: 'A white-painted surface and a black-painted one are at 80°C. In the infrared, how do their emissions compare?',
    replies: [
      'White emits far less',
      'White emits far more',
      'White emits less, and it looks it',
      'They are about equal',
    ],
    right: 3,
    why: 'Both paints have emissivity near 0.9 in the infrared, where 80°C objects radiate. The colors differ only in visible light.',
  },
  {
    ask: 'A fin has m = 10 per meter and length 0.1 m, with an insulated tip. What is its efficiency, tanh(mL)/(mL)?',
    replies: ['1.00', '0.76', '0.50', '0.24'],
    right: 1,
    why: 'mL = 1 and tanh(1) = 0.762, so η = 0.762 / 1 ≈ 0.76. The fin carries about 76% of what an ideal all-hot fin would.',
  },
  {
    ask: 'A counterflow exchanger has end differences ΔT1 = 60 K and ΔT2 = 20 K. What is the log mean temperature difference?',
    replies: ['40.0 K', '80.0 K', '36.4 K', '30.0 K'],
    right: 2,
    why: 'ΔTlm = (60 − 20) / ln(60/20) = 40 / 1.099 = 36.4 K. The plain average, 40 K, overestimates it a little.',
  },
  {
    ask: 'A small steel ball cooling in air has a Biot number of 0.002. What does that tell you?',
    replies: ['Its middle lags far behind its skin', 'It cools faster than it would in water', 'You must use CFD to find its temperature', 'It stays at nearly one temperature, so the lumped model works'],
    right: 3,
    why: 'Bi under 0.1 means the resistance inside the solid is tiny next to the film outside. The ball is nearly one temperature, and T falls as e^(−t/τ).',
  },
  {
    ask: 'A part with a time constant of 20 minutes leaves a furnace. About how long until it has made 95% of its way to room temperature?',
    replies: ['About 60 minutes', 'About 20 minutes', 'About 95 minutes', 'About 10 minutes'],
    right: 0,
    why: 'After 3τ only e^(−3) ≈ 5% of the difference is left, so about 3 × 20 = 60 minutes. After one τ, 37% is still left.',
  },
  {
    ask: 'Written as a coefficient, about how big is the radiation from a black surface near room temperature?',
    replies: ['About 0.06 W/(m²·K)', 'About 600 W/(m²·K)', 'About 6 W/(m²·K)', 'About 60 W/(m²·K)'],
    right: 2,
    why: 'h_rad = εσ(Ts² + Tsur²)(Ts + Tsur) comes to about 6 near room temperature, the same size as natural convection. So in still air it carries about half the heat.',
  },
  {
    ask: 'A chip makes 10 W. R_jc = 1.0 K/W, the paste is 0.5 K/W and the heat sink is 3.0 K/W. The air is 40°C. What is the junction temperature?',
    replies: ['55°C', '85°C', '45°C', '125°C'],
    right: 1,
    why: 'The resistances are in series: 4.5 K/W in all. Tj = 40 + 10 × 4.5 = 85°C. Using only the heat sink gives 70°C, too low.',
  },
  {
    ask: 'An insulation is rated R = 5 m²·K/W in SI units. About what is its R-value in U.S. units (ft²·°F·h/Btu)?',
    replies: ['R-5', 'R-0.9', 'R-50', 'R-28'],
    right: 3,
    why: 'R_US = 5.678 × R_SI = 5.678 × 5 = 28.4. Dividing instead of multiplying gives 0.9, a common slip between the two systems.',
  },
  {
    ask: 'A wall of 500 ft² has a total R of 20 ft²·°F·h/Btu, with 70°F inside and 20°F outside. How much heat does it lose?',
    replies: ['1,250 Btu/h', '500,000 Btu/h', '25 Btu/h', '10,000 Btu/h'],
    right: 0,
    why: 'Q = A × ΔT / R = 500 × 50 / 20 = 1,250 Btu/h. Multiplying by R instead of dividing gives 500,000.',
  },
  {
    ask: 'Steam condenses on one side of an exchanger, so Cr = 0. Its NTU is 1. What is its effectiveness?',
    replies: ['0.37', '0.63', '1.00', '0.50'],
    right: 1,
    why: 'With Cr = 0, ε = 1 − e^(−NTU) = 1 − e^(−1) = 0.63. The 0.37 is e^(−1), the share it does not move.',
  },
  {
    ask: 'An exchanger has a clean U of 500 W/(m²·K). In service it gains a fouling resistance of 0.0004 m²·K/W. What is its fouled U?',
    replies: ['500 W/(m²·K)', '600 W/(m²·K)', '417 W/(m²·K)', '100 W/(m²·K)'],
    right: 2,
    why: '1/U = 1/500 + 0.0004 = 0.0024, so U = 417. Fouling adds resistance in series, so U can only fall, never rise.',
  },
  {
    ask: 'Insulating a steam line costs $2,000 installed and saves $4,000 a year in steam. What is its simple payback?',
    replies: ['About 6 months', 'About 2 years', 'About 2 months', 'About 8 years'],
    right: 0,
    why: 'Payback = cost / yearly savings = 2,000 / 4,000 = 0.5 years, six months. Turning the fraction over gives 2 years, a common slip.',
  },
  {
    ask: 'In a cooling test, ln(θi/θ) plotted against time has a slope of 0.0001 per second. The water’s mc is 2,000 J/K. What is the container’s UA?',
    replies: ['0.0001 W/K', '20 W/K', '2 W/K', '0.2 W/K'],
    right: 3,
    why: 'τ = 1 / slope = 10,000 s, and UA = mc / τ = 2,000 / 10,000 = 0.2 W/K.',
  },
];
