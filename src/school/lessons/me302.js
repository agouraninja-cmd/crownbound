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
];
