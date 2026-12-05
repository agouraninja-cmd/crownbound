// CHE 303 — Transport & Separations. Professor Mei-Ling Tsuchiya, the Process Lab
// (the Crucible Hall, Ironhold). Heat transfer and heat exchangers, diffusion and mass
// transfer, distillation and absorption columns, and the design of a separation train.
// Its stations: 0 the demonstration table (a distillation; sorting a mixture), 1 the
// furnace (Esther: heat conducted along rods), 2 the reactor column (Rahul: ammonia
// absorbed from rising air into falling water). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'che303-1',
    title: 'Heat transfer: conduction, convection, exchangers',
    minutes: 14,
    goals: [
      'Use Fourier’s law for conduction and the convection equation',
      'Size a heat exchanger from its duty, U and the log-mean temperature difference',
      'Say why counter-current flow needs less area than parallel flow',
    ],
    steps: [
      {
        say: 'Welcome back. Last term you counted the heat a process needs. Now we ask how fast it can move, and how much steel it takes to move it.',
        board: {
          title: 'CHE 303 · Lesson 1: Heat transfer',
          lines: [
            'Conduction: heat through a solid',
            'Convection: heat to or from a moving fluid',
            'Exchanger: Q = U A ΔT(lm)',
            'Today: size an exchanger from its duty',
          ],
        },
      },
      { say: 'Heat flows from hot to cold, always. How fast depends on the temperature difference, the area and the resistance in the way.' },
      {
        say: 'Conduction is heat moving through a solid or a still fluid. Fourier’s law says the flow is proportional to the area and the temperature drop.',
        board: {
          title: 'Conduction through a slab',
          lines: [
            'Q = k A ΔT / L   (W)',
            'k = conductivity: steel about 50, copper about 400,',
            'brick about 0.7, air 0.026 W/(m·K)',
            'Wall: k = 0.5, A = 10 m², ΔT = 20 K, L = 0.2 m',
            'Q = 0.5 × 10 × 20 / 0.2 = 500 W',
          ],
        },
      },
      { say: 'Double the thickness and you halve the heat. That is why insulation works. Air is a terrible conductor, so trapped air makes a good blanket.' },
      {
        lab: {
          title: 'Heat along a rod',
          at: 1,
          intro: 'Come over to the furnace. Esther has two rods, one end of each in the furnace, and we will work out how much heat they carry.',
          steps: [
            {
              do: 'Read the temperatures along the steel rod',
              see: 'The steel rod is 0.5 m long, wrapped in insulation, with a cross-section of 2 cm², or 0.0002 m². One end is at 325 °C and the other end is held at 25 °C.',
            },
            {
              do: 'Work out the heat conducted',
              ask: 'With k = 50 W/(m·K) and ΔT = 300 K, what is Q = kAΔT/L?',
              replies: ['600 W', '6 W', '0.06 W'],
              right: 1,
              why: 'Q = 50 × 0.0002 × 300 / 0.5 = 6 W. The area must be in square meters: 2 cm² is 0.0002 m², not 2.',
            },
            {
              do: 'Swap in a copper rod of the same size',
              ask: 'Copper has k about 400. How does its heat flow compare?',
              replies: ['About 8 times as much', 'About the same', 'About one eighth as much'],
              right: 0,
              why: 'Q is proportional to k, and 400 / 50 = 8. Same area, length and temperatures, so the copper carries about 48 W. That is why pots have copper bases.',
            },
            {
              do: 'Double the length of the steel rod',
              ask: 'What happens to the heat flow?',
              replies: ['It doubles', 'It halves', 'It stays at 6 W'],
              right: 1,
              why: 'Q varies as 1/L. A rod twice as long has twice the resistance, so the same temperature difference drives half as much heat, 3 W.',
            },
          ],
          record: 'In your own words: which three things set how fast heat conducts through a wall?',
          after: 'Conduction is the simplest transport law. Heat, mass and momentum all share this shape.',
        },
      },
      {
        say: 'Convection is heat moving between a surface and a moving fluid. The law is simple, but all the difficulty hides in the coefficient h.',
        board: {
          title: 'Convection',
          lines: [
            'Q = h A (T surface − T fluid)',
            'h in W/(m²·K), found from correlations or tests',
            'Air, natural: about 5–25',
            'Water, forced: about 500–10,000',
            'Faster flow thins the film, so h rises',
          ],
        },
      },
      {
        check: {
          ask: 'A hot pipe is cooled first by still air, then by a fan blowing over it. How does the heat loss compare?',
          replies: ['The fan raises h, so more heat is lost', 'The fan lowers h, so less heat is lost', 'There is no change'],
          right: 0,
          why: 'Moving air thins the stagnant film at the surface, so h rises and Q = hAΔT grows. A fan cools a hot pipe for exactly that reason.',
        },
      },
      { say: 'In a real exchanger, heat crosses several resistances in series: a film on one side, the wall, and a film on the other, plus fouling dirt.' },
      { say: 'Fouling is a layer of scale or grime on the metal. It adds resistance, so exchangers must be cleaned or built with extra area.' },
      {
        say: 'We lump the resistances into one overall coefficient U. Then the exchanger equation is short, but the temperature difference needs care.',
        board: {
          title: 'The exchanger equation',
          lines: [
            'Duty: Q = m cp ΔT  (one stream, no phase change)',
            'Area: Q = U A ΔT(lm)',
            'ΔT(lm) = (ΔT₁ − ΔT₂) / ln(ΔT₁ / ΔT₂)',
            'ΔT₁, ΔT₂ = the temperature gaps at the two ends',
          ],
        },
      },
      {
        say: 'The temperature gap changes along the exchanger, so we use a log-mean average. Example: heat 2.0 kg/s of water from 20 to 60 °C with hot oil.',
        board: {
          title: 'Counter-current, worked',
          lines: [
            'Q = 2.0 × 4.18 × 40 = 334.4 kW. Oil 120 → 70 °C, U = 500',
            'Ends: 120 − 60 = 60 and 70 − 20 = 50 K',
            'ΔT(lm) = (60 − 50) / ln(1.2) = 54.9 K',
            'A = 334,400 / (500 × 54.9) = 12.2 m²',
          ],
        },
      },
      { say: 'Now run the same streams in parallel flow, both entering at the same end. The gaps are 100 K and 10 K, so the log-mean drops to 39.1.' },
      { say: 'Same duty, same U. The area becomes 334,400 / (500 × 39.1) = 17.1 square meters. Counter-current needs about 30 percent less.' },
      {
        check: {
          ask: 'Why does counter-current flow need less area than parallel flow for the same inlet and outlet temperatures?',
          replies: ['It has a smaller U', 'It keeps a larger average temperature gap', 'It makes the fluids move faster'],
          right: 1,
          why: 'In counter-current flow the cold stream meets the hot stream at every point with a reasonable gap. Parallel flow has a large gap at one end and almost none at the other.',
        },
      },
      {
        solve: {
          title: 'Size a counter-current exchanger',
          prompt: 'Hot water (0.75 kg/s) cools from 90 to 50 °C, heating cold water (1.0 kg/s) from 15 to 45 °C, counter-current, U = 400 W/(m²·K). What area is needed? cp = 4.18 kJ/(kg·K).',
          answer: 7.88,
          tolerance: 0.1,
          unit: 'm²',
          hints: [
            'Duty from the cold stream: Q = 1.0 × 4.18 × 30 = 125.4 kW = 125,400 W.',
            'Counter-current gaps: 90 − 45 = 45 K and 50 − 15 = 35 K. ΔT(lm) = 10 / ln(45/35) = 39.8 K.',
          ],
          solution: 'Q = 1.0 × 4.18 × 30 = 125.4 kW. Gaps: ΔT₁ = 90 − 45 = 45 K, ΔT₂ = 50 − 15 = 35 K. ΔT(lm) = 10 / ln(45/35) = 39.8 K. A = Q / (U ΔT(lm)) = 125,400 / (400 × 39.8) = 7.88 m².',
          after: 'Check: the hot side gives 0.75 × 4.18 × 40 = 125.4 kW too. Both sides must carry the same duty.',
        },
      },
      {
        note: {
          prompt: 'Write the exchanger equation and say what each symbol means.',
          example: 'Q = U A ΔT(lm): duty, overall coefficient, area, log-mean temperature difference.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: duty from the streams, area from the gap. Counter-current flow gets the most from every square meter.' },
    ],
    recap: [
      'Conduction: Q = k A ΔT / L. Thicker or lower-k material carries less heat. Convection: Q = h A ΔT.',
      'Duty comes from the streams: Q = m cp ΔT. Area comes from Q = U A ΔT(lm).',
      'The log-mean temperature difference averages the gaps at the two ends: (ΔT₁ − ΔT₂) / ln(ΔT₁ / ΔT₂).',
      'Counter-current flow keeps a bigger gap along the whole exchanger than parallel flow, so it needs less area.',
    ],
    words: [
      { term: 'conduction', means: 'heat moving through a solid or still fluid by contact between molecules' },
      { term: 'convection', means: 'heat moving between a surface and a flowing fluid' },
      { term: 'thermal conductivity', means: 'k: how easily a material conducts heat, in W/(m·K)' },
      { term: 'heat transfer coefficient', means: 'h: how well a flowing fluid takes heat from a surface, in W/(m²·K)' },
      { term: 'overall coefficient', means: 'U: all the resistances between two fluids lumped into one number' },
      { term: 'log-mean temperature difference', means: 'the right average of the end gaps in an exchanger' },
      { term: 'fouling', means: 'a layer of scale or dirt on a surface that adds resistance' },
    ],
    homework: {
      deed: 'Estimate the heat loss through a wall or window',
      how: 'Choose a window or an outside wall in your home. Measure its area and thickness, and look up a conductivity: about 0.8 W/(m·K) for glass, 0.7 for brick, 0.04 for fiberglass insulation. Take a cold day’s difference between inside and outside air. Work out Q = k A ΔT / L in watts and say how much a wall or window with twice the insulation would save.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'che303-2',
    title: 'Mass transfer and diffusion',
    minutes: 14,
    goals: [
      'Use Fick’s law to find a diffusion flux',
      'Describe the film model and why stirring speeds transfer',
      'Explain how a gas dissolves into a liquid and what limits it',
    ],
    steps: [
      {
        say: 'Heat flows from hot to cold. A chemical moves from where it is crowded to where it is thin. Today is that second half of transport.',
        board: {
          title: 'CHE 303 · Lesson 2: Mass transfer and diffusion',
          lines: [
            'Diffusion: random motion that evens things out',
            'Fick’s law: flux = D × concentration gradient',
            'Film model: a thin still layer is the bottleneck',
            'Gases dissolving: solubility sets the limit',
          ],
        },
      },
      { say: 'Drop dye into still water. It spreads slowly, with no stirring. That is diffusion: molecules wander at random and the crowd thins out.' },
      {
        say: 'Fick’s law has the same shape as Fourier’s. The flux is proportional to the concentration gradient, and D, the diffusivity, is the constant.',
        board: {
          title: 'Fick’s law',
          lines: [
            'J = D ΔC / L   (flux, mol per m² per s)',
            'D: gas about 10⁻⁵ m²/s, liquid about 10⁻⁹, solid far smaller',
            'Time to spread a distance L: t ≈ L² / (2D)',
            'L = 1 cm in liquid: 10⁻⁴ / (2 × 10⁻⁹) = 5 × 10⁴ s, 14 h',
            'L = 1 cm in gas: about 5 s',
          ],
        },
      },
      { say: 'Diffusion is quick over tiny distances and miserably slow over big ones. A cup of tea with sugar left alone takes hours to sweeten evenly.' },
      { say: 'That is why we stir. Stirring is not diffusion at all. It carries the chemical across the big distances and leaves diffusion only the small gaps.' },
      {
        check: {
          ask: 'The same molecules must spread across 1 cm, once through a gas and once through a liquid. Which is faster, and by about how much?',
          replies: ['The liquid, by about 10,000 times', 'They take the same time', 'The gas, by about 10,000 times'],
          right: 2,
          why: 'D for gases is around 10⁻⁵ m²/s and for liquids around 10⁻⁹, so the gas is about 10,000 times faster. Molecules in a liquid are packed much tighter.',
        },
      },
      {
        say: 'Near any surface, there is a thin still layer where only diffusion works. The film model puts all the resistance in that layer.',
        board: {
          title: 'The film model',
          lines: [
            'Flux: N = k_c (C interface − C bulk)',
            'k_c = D / (film thickness)',
            'Stirring thins the film, so k_c rises',
            'Faster flow or more surface means more transfer',
          ],
        },
      },
      { say: 'Heat and mass transfer are cousins. The coefficients h and k_c play the same role, and thin films and more area help both.' },
      {
        solve: {
          title: 'Flux across a film',
          prompt: 'A solute diffuses through a liquid layer 0.5 mm thick, with D = 2 × 10⁻⁹ m²/s and a concentration drop of 100 mol/m³ across it. What is the flux in micromoles per m² per second?',
          answer: 400,
          tolerance: 4,
          unit: 'µmol/(m²·s)',
          hints: [
            'J = D ΔC / L. Convert the thickness first: 0.5 mm = 5 × 10⁻⁴ m.',
            'J = 2 × 10⁻⁹ × 100 / 5 × 10⁻⁴ = 4 × 10⁻⁴ mol/(m²·s). One µmol is 10⁻⁶ mol, so that is 400.',
          ],
          solution: 'L = 0.5 mm = 5 × 10⁻⁴ m. J = D ΔC / L = 2 × 10⁻⁹ × 100 / 5 × 10⁻⁴ = 4 × 10⁻⁴ mol/(m²·s) = 400 µmol/(m²·s). Halving the film thickness would double it.',
          after: 'Units are the whole trick. Meters, seconds and moles must all match.',
        },
      },
      { say: 'Now two phases. When a gas meets a liquid, the gas dissolves until the two are in balance. Henry’s law describes the balance for a dilute solute.' },
      {
        say: 'At the interface, the amount dissolved is proportional to the gas’s partial pressure. Heat the liquid and less gas stays dissolved.',
        board: {
          title: 'Gas into liquid',
          lines: [
            'Henry’s law: p = H x (partial pressure, mole fraction)',
            'More pressure: more dissolves (a sealed soda)',
            'Warmer liquid: less dissolves (a flat warm soda)',
            'Rate: N = k_c (C interface − C bulk) in the liquid film',
          ],
        },
      },
      { say: 'Henry’s law fits dilute gases that do not react much. Very soluble gases like ammonia need measured data, but the ideas hold.' },
      {
        lab: {
          title: 'Ammonia into water in the column',
          at: 2,
          intro: 'Come over to the reactor column. Rahul is running air with a little ammonia up it while water falls down it, to clean the air.',
          steps: [
            {
              do: 'Start the water, then bleed ammonia into the air',
              see: 'A drop of indicator in the water turns pink wherever the water has taken up ammonia. The pink spreads down the column, deepest at the bottom where the water has taken up the most. Near the top it is faint.',
            },
            {
              do: 'Smell the air going in and the air coming out',
              see: 'The entering air has a sharp ammonia smell. At the top outlet you can barely smell anything.',
            },
            {
              do: 'Ask where the air gets cleanest',
              ask: 'Why is the air cleanest at the top, where it leaves?',
              replies: ['It meets the freshest water last', 'The column is cooler there', 'Ammonia is heavier and sinks'],
              right: 0,
              why: 'At the top the water is still clean, so it can take up the last traces. Meeting fresh water last is the point of counter-current flow.',
            },
            {
              do: 'Double the water flow',
              ask: 'What happens to the ammonia in the air leaving the column?',
              replies: ['It rises', 'It falls further', 'It does not change'],
              right: 1,
              why: 'More water keeps the bulk liquid cleaner, so the gap in concentration stays larger and the film transfer goes further. The exit air gets cleaner.',
            },
            {
              do: 'Look at the beads packed inside',
              ask: 'Why is the column filled with beads?',
              replies: ['To slow the water to a stop', 'To give a huge wet surface for transfer', 'To warm the gas'],
              right: 1,
              why: 'Transfer happens at the gas-liquid interface. Beads spread the water into thin wet films with a huge area, so the gas has more surface to dissolve into.',
            },
          ],
          record: 'In your own words: what makes a gas absorb faster into a falling liquid?',
          after: 'More surface, thinner films and fresh liquid at the top: those are the levers of any absorber.',
        },
      },
      { say: 'Exactly this design cleans smokestacks, removes carbon dioxide from gas streams and scrubs fumes from factories. The same pattern repeats.' },
      {
        check: {
          ask: 'A bottle of soda goes flat faster when it is left warm. Which idea explains it?',
          replies: ['Warmer liquid dissolves less gas', 'Warmer liquid has more pressure', 'Gas stops diffusing when warm'],
          right: 0,
          why: 'Solubility of a gas in a liquid falls as temperature rises, so more of the carbon dioxide leaves. Diffusion actually gets faster with warmth, not slower.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does the film model say limits how fast something moves from a gas into a liquid?',
          look: ['film', 'diffusion', 'interface', 'resistance', 'surface'],
          model: 'Near the interface there is a thin layer where the fluid is nearly still, so the chemical must diffuse across it. Diffusion across that layer is the bottleneck. Stirring or faster flow thins the layer, and more surface area gives more place to transfer.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: Fick’s law for the flux, the film for the bottleneck, and Henry’s law for the limit. Next we use these in columns.' },
    ],
    recap: [
      'Fick’s law: J = D ΔC / L. D is about 10⁻⁵ m²/s in gases and 10⁻⁹ in liquids, so gases diffuse far faster.',
      'Diffusion time grows as the distance squared, t ≈ L² / (2D), so stirring does the long distances.',
      'The film model puts the resistance in a thin still layer at the surface: N = k_c ΔC, with k_c = D / thickness.',
      'A gas dissolves until Henry’s law balance. More pressure dissolves more, a warmer liquid dissolves less.',
    ],
    words: [
      { term: 'diffusion', means: 'spreading of a chemical by random molecular motion, from high to low concentration' },
      { term: 'diffusivity', means: 'D: how fast a chemical diffuses through a medium, in m²/s' },
      { term: 'flux', means: 'the amount moving per unit area per unit time' },
      { term: 'mass transfer coefficient', means: 'k_c: the proportionality between flux and concentration difference' },
      { term: 'film model', means: 'the idea that all the resistance sits in a thin still layer next to the surface' },
      { term: 'Henry’s law', means: 'a dilute gas dissolves in proportion to its partial pressure' },
    ],
    homework: {
      deed: 'Time diffusion in a clear glass',
      how: 'Fill a clear glass with still water at room temperature and add one drop of food coloring without stirring. Take a photo every 10 minutes for an hour. Measure how far the color has spread and check that the distance grows more slowly than the time. Then repeat with a stir and write down what stirring changed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'che303-3',
    title: 'Distillation and absorption columns',
    minutes: 14,
    goals: [
      'Use relative volatility to predict the vapor in balance with a liquid',
      'Write the material balance around a distillation column',
      'Describe how absorption and distillation columns differ',
    ],
    steps: [
      {
        say: 'Distillation is the most used separation in industry. Every drop of gasoline and every bottle of whiskey comes out of a column.',
        board: {
          title: 'CHE 303 · Lesson 3: Distillation and absorption',
          lines: [
            'Boil a mixture: the vapor is richer in the lighter part',
            'Relative volatility says how much richer',
            'A column repeats that on many trays',
            'Absorption removes a gas with a liquid',
          ],
        },
      },
      { say: 'The idea is simple. Boil a mixture of two liquids and the vapor has more of the one that boils more easily. Condense it and you have a richer liquid.' },
      {
        lab: {
          title: 'Distilling a mixture of ethanol and water',
          at: 0,
          intro: 'Come over to the demonstration table. The flask holds ethanol and water, and we will heat it and collect what boils off.',
          steps: [
            {
              do: 'Heat the flask and watch the thermometer',
              see: 'The mixture boils below the 100 °C of water, because ethanol boils at 78 °C. As time passes the thermometer climbs toward 100 °C.',
            },
            {
              do: 'Collect three cuts in separate jars',
              see: 'You collect the first, middle and last portions of the distillate. A technician tests a spoonful of each: the first burns with a pale blue flame, the middle weakly, the last not at all.',
            },
            {
              do: 'Compare the cuts',
              ask: 'Which cut is richest in ethanol?',
              replies: ['The last, because it boiled longest', 'The first, because ethanol is more volatile', 'They are all equal'],
              right: 1,
              why: 'Ethanol boils more easily, so it leaves first and the early distillate is richer in it. As the flask runs out of ethanol, what boils off is more and more water.',
            },
            {
              do: 'Redistill the first cut through a packed column',
              see: 'The product is richer again, and a third pass improves it less each time. It climbs to about 95 wt% ethanol and then refuses to go further.',
            },
            {
              do: 'Ask why it stops',
              ask: 'Why can ordinary distillation not make 100% ethanol from this mixture?',
              replies: ['The column is too short', 'It forms an azeotrope: vapor and liquid have the same composition', 'Ethanol breaks down when boiled'],
              right: 1,
              why: 'Ethanol and water form an azeotrope near 95 wt% ethanol. There, the vapor has the same composition as the liquid, so boiling cannot separate them further.',
            },
          ],
          record: 'In your own words: why is the first drop of distillate richer in the lighter component?',
          after: 'A column does this over and over, automatically, on dozens of trays.',
        },
      },
      {
        say: 'To put numbers on it, we use relative volatility, α. It compares how much richer the vapor gets for each of two components.',
        board: {
          title: 'Relative volatility',
          lines: [
            'α = (y_A / x_A) / (y_B / x_B)  (x liquid, y vapor)',
            'Ideal mixtures: α = P_sat,A / P_sat,B (Raoult’s law)',
            'y = α x / [1 + (α − 1) x]',
            'α = 2.5, x = 0.4: y = 1.0 / 1.6 = 0.625',
          ],
        },
      },
      { say: 'The bigger α is, the easier the split. When α is close to 1 the vapor and liquid look alike, and you need many trays and a lot of heat.' },
      {
        check: {
          ask: 'For α = 3 and a liquid with mole fraction x = 0.20 of the light component, what is the vapor mole fraction y?',
          replies: ['0.60', '0.20', '0.43'],
          right: 2,
          why: 'y = αx / [1 + (α − 1)x] = 0.6 / 1.4 = 0.43. The vapor is richer than the liquid but not 0.60, which is only αx without the denominator.',
        },
      },
      { say: 'A column stacks many stages. Vapor rises through trays while liquid runs down. Each tray moves the mixture a step toward pure.' },
      {
        say: 'At the top, a condenser returns some liquid as reflux. At the bottom, a reboiler boils the liquid. Reflux is what makes sharp separations possible.',
        board: {
          title: 'The column',
          lines: [
            'Feed F in the middle; distillate D at the top; bottoms B',
            'Reflux ratio R = reflux flow / D',
            'More reflux: fewer trays, more heat',
            'Minimum reflux: infinite trays. Total reflux: fewest trays',
          ],
        },
      },
      {
        say: 'First the plain balances. Feed F has a fraction z of the light component, the one easier to boil. Example: 100 kmol/h at z = 0.40.',
        board: {
          title: 'Column material balance',
          lines: [
            'F = D + B and F z = D x_D + B x_B',
            'D = F (z − x_B) / (x_D − x_B)',
            'x_D = 0.95, x_B = 0.05: D = 100 × 0.35 / 0.90',
            'D = 38.9 kmol/h, B = 61.1; check light: 36.9 + 3.1 = 40',
          ],
        },
      },
      { say: 'Real columns run near 1.2 to 1.5 times the minimum reflux, as a rule of thumb. Less costs too many trays, and more costs too much heat.' },
      {
        say: 'At total reflux, the fewest trays follow from Fenske’s equation. With α = 2.5, x_D = 0.95 and x_B = 0.05, you need 6.4 equilibrium stages.',
        board: {
          title: 'Fewest stages (Fenske)',
          lines: [
            'N(min) = ln[(x_D/(1 − x_D)) × ((1 − x_B)/x_B)] / ln α',
            'The bracket: 19 × 19 = 361, and ln 361 = 5.89',
            'ln 2.5 = 0.916, so N(min) = 5.89 / 0.916 = 6.4',
          ],
        },
      },
      {
        check: {
          ask: 'The reflux ratio of a column is increased. What happens?',
          replies: ['It needs fewer trays but uses more heat', 'It needs more trays and less heat', 'It needs fewer trays and less heat'],
          right: 0,
          why: 'More reflux makes each tray more effective, so fewer trays are needed. But more liquid is returned and must be boiled again, which costs energy.',
        },
      },
      {
        solve: {
          title: 'Distillate flow',
          prompt: 'A column is fed 100 kmol/h with 50 mol% light component. The distillate is 95 mol% light and the bottoms 10 mol% light. What is the distillate flow D?',
          answer: 47.06,
          tolerance: 0.1,
          unit: 'kmol/h',
          hints: [
            'Light component balance: 100 × 0.50 = D × 0.95 + B × 0.10, with B = 100 − D.',
            'D = F (z − x_B) / (x_D − x_B) = 100 × (0.50 − 0.10) / (0.95 − 0.10).',
          ],
          solution: 'D = F (z − x_B) / (x_D − x_B) = 100 × 0.40 / 0.85 = 47.06 kmol/h. Then B = 52.94. Check the light component: 47.06 × 0.95 + 52.94 × 0.10 = 44.7 + 5.3 = 50.',
          after: 'Always do that last check. Light in must equal light out.',
        },
      },
      { say: 'Absorption is the sister process. A liquid solvent flows down and takes a gas out of a rising stream, as in the column you saw at the glass.' },
      { say: 'Stripping is the reverse: hot gas or steam pulls the dissolved gas out of the liquid, so the solvent can be reused.' },
      {
        explain: {
          ask: 'In your own words: how is an absorption column different from a distillation column?',
          look: ['solvent', 'heat', 'vapor', 'liquid', 'gas'],
          model: 'In distillation, heat creates a vapor and the two phases are made by the process itself, so the split depends on how easily the components boil. In absorption, an added liquid solvent dissolves one component out of a gas, so the split depends on solubility.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: volatility sets how easy, reflux sets the trade between trays and heat, and balances set the flows.' },
    ],
    recap: [
      'Vapor is richer in the more volatile component. Relative volatility α gives y = αx / [1 + (α − 1)x].',
      'A column’s balance: F = D + B and F z = D x_D + B x_B, so D = F (z − x_B) / (x_D − x_B).',
      'More reflux means fewer trays but more heat. Real columns run near 1.2 to 1.5 times the minimum reflux.',
      'An azeotrope stops ordinary distillation, and absorption uses a liquid solvent where distillation uses heat.',
    ],
    words: [
      { term: 'relative volatility', means: 'α: how much easier one component boils than another' },
      { term: 'Raoult’s law', means: 'for an ideal mixture, the vapor pressure of a component is its mole fraction times its pure vapor pressure' },
      { term: 'reflux', means: 'liquid returned from the top condenser to run down the column' },
      { term: 'distillate', means: 'the product taken from the top of a distillation column' },
      { term: 'bottoms', means: 'the product taken from the bottom of a distillation column' },
      { term: 'azeotrope', means: 'a mixture whose vapor has the same composition as its liquid, so distillation cannot split it' },
      { term: 'absorption', means: 'removing a gas from a stream by dissolving it in a liquid' },
    ],
    homework: {
      deed: 'Do the material balance on a column on paper',
      how: 'Take this column: feed 200 kmol/h with 30 mol% light, distillate 90 mol% light, bottoms 5 mol% light. Find D and B and check that the light component balances. Then use α = 2.5 to find the vapor in balance with a liquid at x = 0.30. You should get D = 58.8 kmol/h, B = 141.2 and y = 0.52.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'che303-4',
    title: 'Designing a separation train',
    minutes: 14,
    goals: [
      'Match a separation method to the property that differs in a mixture',
      'Use common rules to order several separations',
      'Combine recoveries along a train to find the overall recovery',
    ],
    steps: [
      {
        say: 'Real products rarely come as a simple pair. A plant makes a mixture and then must pull it apart into several pure streams. That is a separation train.',
        board: {
          title: 'CHE 303 · Lesson 4: Separation trains',
          lines: [
            'Pick a method for the property that differs',
            'Order the separations sensibly',
            'Purity and recovery trade against cost',
            'Recoveries multiply down a train',
          ],
        },
      },
      { say: 'The first question is always what is different. Each separation method exploits one property that differs between the things to be split.' },
      {
        say: 'Here is a table of the usual suspects. The difference decides the tool, and the size of the difference decides the cost.',
        board: {
          title: 'Method by property',
          lines: [
            'Boiling point: distillation',
            'Solubility in a solvent: absorption, extraction',
            'Size: filtration, membranes',
            'Stickiness to a surface: adsorption',
            'Freezing or crystallizing point: crystallization',
          ],
        },
      },
      {
        lab: {
          title: 'Sorting a mixture',
          at: 0,
          intro: 'Come over to the demonstration table. A dish holds iron filings, sand and salt, all dry and mixed, and we must separate all three.',
          steps: [
            {
              do: 'Weigh what is in the dish',
              see: 'The dish holds 10 g of iron filings, 30 g of sand and 10 g of salt. Each has a different property we can use.',
            },
            {
              do: 'Choose the first separation',
              ask: 'Which step should come first?',
              replies: ['Dissolve everything in water', 'Pass a magnet over the dry mix', 'Boil the mixture dry'],
              right: 1,
              why: 'The magnet is cheap, quick and takes only the iron. Doing it dry avoids rust and keeps the remaining separations simple. Start with the easiest, cleanest split.',
            },
            {
              do: 'Stir the rest into water and pour it through filter paper',
              see: 'The salt dissolves and passes through with the water. The sand stays on the filter paper, which is a separation by size.',
            },
            {
              do: 'Boil the water off the clear filtrate',
              see: 'The water leaves as steam and white salt crystals remain in the dish. Crystallization is separating by solubility.',
            },
            {
              do: 'Weigh each product',
              ask: 'The salt comes out at 9.1 g. What is its recovery?',
              replies: ['9.1%', '91%', '99%'],
              right: 1,
              why: 'Recovery = 9.1 g out / 10 g in = 0.91, or 91%. Recoveries are fractions of what went in, never of what came out.',
            },
            {
              do: 'Look for the missing 0.9 g of salt',
              ask: 'Where did the missing salt go?',
              replies: ['It was destroyed', 'It stayed on the wet sand and filter paper', 'It turned into iron'],
              right: 1,
              why: 'Nothing is destroyed. Salt water clung to the wet sand and paper, so some salt was thrown away with them. A rinse would raise the recovery.',
            },
          ],
          record: 'In your own words: why did we choose this order of steps, and what could we change to recover more salt?',
          after: 'Your three-product train used three methods, one per property. A real plant does the same, with much bigger equipment.',
        },
      },
      { say: 'Methods often work as a team. To dry ethanol past its azeotrope, plants distill close to it and then finish with a drying bed or a membrane.' },
      {
        say: 'With distillation alone, three products need two columns, and there is more than one way to order them. Four products have five orderings.',
        board: {
          title: 'Ordering columns',
          lines: [
            'Products: 3 → 2 sequences · 4 → 5 · 5 → 14',
            'Direct: take the lightest off the top first',
            'Indirect: take the heaviest off the bottom first',
            'Each sequence has a different cost',
          ],
        },
      },
      {
        check: {
          ask: 'How many different sequences of ordinary distillation columns can separate a mixture into four products?',
          replies: ['2', '4', '5', '14'],
          right: 2,
          why: 'Three products give 2 sequences, four give 5 and five give 14. The count climbs fast, which is why engineers use rules of thumb to choose.',
        },
      },
      { say: 'No rule is perfect, but a few have held up for decades. Here are the main ones. They sometimes disagree, and a simulation then settles it.' },
      {
        say: 'Remove the troublemakers first. Then do the easy splits, and leave the hardest one for last when the fewest components remain.',
        board: {
          title: 'Rules of thumb',
          lines: [
            '1. Remove corrosive or hazardous components early',
            '2. Do the easy separations first, the hardest last',
            '3. Remove the most plentiful component early',
            '4. Prefer splits that divide the feed near evenly',
          ],
        },
      },
      { say: 'Rule two has a reason. A hard split has a low α, so it needs a lot of reflux. Doing it when flows are small keeps the big, costly column small.' },
      {
        check: {
          ask: 'Two liquids boil at 78 and 80 °C. A third boils at 140 °C. Which separation is hardest, and where should it go in the train?',
          replies: ['The 78/80 split, and it should come last', 'The 78/80 split, and it should come first', 'The 140 °C split, and it should come last'],
          right: 0,
          why: 'Two close boiling points mean α near 1, so that split needs many trays and lots of reflux. Take out the easy 140 °C component first so the hard column handles less.',
        },
      },
      { say: 'The product spec matters. Fuel ethanol must be nearly water-free, while a cleaning solvent can be less pure. More purity costs more reflux.' },
      {
        say: 'Now the bill. Distillation energy goes mostly to reboilers, so a big share of a plant’s cost is steam. Heat from one stream can often warm another.',
      },
      {
        say: 'Last, purity and recovery. Recovery is the fraction of the product you keep. Each unit in the train keeps only part, and the parts multiply.',
        board: {
          title: 'Recoveries multiply',
          lines: [
            'Recovery = product out / product in',
            'Two units in series: R = R₁ × R₂',
            'Example: 0.90 × 0.90 = 0.81, not 0.90',
            'Longer trains lose more: each step costs something',
          ],
        },
      },
      {
        solve: {
          title: 'Product through two columns',
          prompt: 'A feed carries 40 kmol/h of product B. The first column recovers 98% of the B it receives and the second recovers 97% of the B it receives. How many kmol/h of B come out?',
          answer: 38.02,
          tolerance: 0.1,
          unit: 'kmol/h',
          hints: [
            'Overall recovery is the product of the two: 0.98 × 0.97.',
            '0.98 × 0.97 = 0.9506. Multiply by 40 kmol/h.',
          ],
          solution: 'Overall recovery = 0.98 × 0.97 = 0.9506. B out = 0.9506 × 40 = 38.02 kmol/h. About 1.98 kmol/h are lost along the way, a loss of nearly 5%.',
          after: 'Two good columns give a worse train. That is why engineers keep trains short.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you choose the first separation in a train for a mixture of several products?',
          look: ['property', 'easy', 'hazardous', 'plentiful', 'hardest'],
          model: 'Find the property that differs between each pair, then pick methods for those differences. Remove corrosive or hazardous components first, do the easy splits early, and leave the hardest split for last, when the flows are smallest.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: pick the method by the property, order the steps by the rules, and remember that every step costs some product.' },
    ],
    recap: [
      'Each separation method uses a property that differs: boiling point, solubility, size, stickiness or freezing point.',
      'Distillation alone gives 2 sequences for three products, 5 for four and 14 for five.',
      'Rules of thumb: remove hazards first, do easy splits first and the hardest last, remove the most plentiful early.',
      'Recoveries multiply down a train, so a long train loses more product than any one unit does.',
    ],
    words: [
      { term: 'separation train', means: 'a series of separation units that splits a mixture into several products' },
      { term: 'recovery', means: 'the fraction of a product in the feed that ends up in the product stream' },
      { term: 'purity', means: 'the fraction of the product stream that is the wanted component' },
      { term: 'adsorption', means: 'sticking of a chemical to the surface of a solid' },
      { term: 'crystallization', means: 'separating a solid from a solution by making it form crystals' },
      { term: 'extraction', means: 'moving a component from one liquid into another solvent that dissolves it better' },
    ],
    homework: {
      deed: 'Separate a household mixture and work out recovery',
      how: 'Mix 20 g of salt and 30 g of sand with a little water in a bowl. Pour it through a coffee filter, then boil the clear liquid dry in a pan. Weigh the dry salt and the dried sand. Compute the recovery of each as a fraction of what you started with, and write down where any loss went.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A wall has k = 1.0 W/(m·K), area 5 m², thickness 0.25 m and a 30 K temperature difference. What is the heat conducted?',
    replies: ['600 W', '150 W', '37.5 W', '1,500 W'],
    right: 0,
    why: 'Q = k A ΔT / L = 1.0 × 5 × 30 / 0.25 = 600 W. Dividing by the thickness means a thinner wall passes more heat.',
  },
  {
    ask: 'Heat conduction through a rod: you double its length and keep everything else the same. What happens to the heat flow?',
    replies: ['It doubles', 'It stays the same', 'It is multiplied by four', 'It halves'],
    right: 3,
    why: 'Q is proportional to 1/L. A longer rod has more resistance, so the same temperature difference drives half as much heat.',
  },
  {
    ask: 'In an exchanger, the end temperature gaps are 40 K and 20 K. What is the log-mean temperature difference?',
    replies: ['30 K', '28.9 K', '60 K', '10 K'],
    right: 1,
    why: 'ΔT(lm) = (40 − 20) / ln(40/20) = 20 / 0.693 = 28.9 K. It is a little below the plain average of 30 K.',
  },
  {
    ask: 'Why is counter-current flow preferred to parallel flow for the same inlet and outlet temperatures?',
    replies: ['It is cheaper to pipe', 'It gives a larger log-mean difference, so less area', 'It makes U larger', 'It makes the fluids hotter'],
    right: 1,
    why: 'Counter-current flow keeps a more even, larger temperature gap along the whole exchanger, so the same duty takes fewer square meters.',
  },
  {
    ask: 'Why does stirring speed up the transfer of a dissolving solid into a liquid?',
    replies: ['It raises the diffusivity', 'It heats the liquid', 'It thins the stagnant film at the surface', 'It lowers the solubility'],
    right: 2,
    why: 'Stirring carries the chemical across long distances and thins the film where only diffusion works, so k_c rises. D itself does not change.',
  },
  {
    ask: 'A gas diffuses through a liquid with D = 10⁻⁹ m²/s over a film 0.1 mm thick, with ΔC = 50 mol/m³. What is the flux?',
    replies: ['5 × 10⁻⁴ mol/(m²·s)', '5 × 10⁻⁹ mol/(m²·s)', '5 × 10⁻¹⁰ mol/(m²·s)', '5 × 10⁻² mol/(m²·s)'],
    right: 0,
    why: 'J = D ΔC / L = 10⁻⁹ × 50 / 10⁻⁴ = 5 × 10⁻⁴ mol/(m²·s). The thickness must be in meters: 0.1 mm = 10⁻⁴ m.',
  },
  {
    ask: 'For α = 2 and x = 0.5 of the light component, what is the vapor mole fraction y in balance with it?',
    replies: ['0.50', '0.75', '0.67', '1.00'],
    right: 2,
    why: 'y = αx / [1 + (α − 1)x] = 1.0 / 1.5 = 0.667. The vapor is richer in the light component than the liquid it came from.',
  },
  {
    ask: 'A column is fed 100 kmol/h at 40 mol% light. The distillate is 90 mol% light and the bottoms 10 mol%. What is D?',
    replies: ['50 kmol/h', '37.5 kmol/h', '40 kmol/h', '60 kmol/h'],
    right: 1,
    why: 'D = F (z − x_B) / (x_D − x_B) = 100 × 0.30 / 0.80 = 37.5 kmol/h. Check light: 37.5 × 0.90 + 62.5 × 0.10 = 40. So D is 37.5, not 50.',
  },
  {
    ask: 'What does raising the reflux ratio of a distillation column do?',
    replies: ['Raises trays needed and lowers heat use', 'Has no effect on either', 'Lowers the trays needed but raises heat use', 'Lowers both'],
    right: 2,
    why: 'More reflux makes the separation easier per tray, so fewer trays are needed. But the extra returned liquid must be boiled again, which uses more energy.',
  },
  {
    ask: 'A train removes product B in two columns with recoveries of 95% and 90%. What is the overall recovery of B?',
    replies: ['92.5%', '95%', '90%', '85.5%'],
    right: 3,
    why: 'Recoveries multiply: 0.95 × 0.90 = 0.855, or 85.5%. The average of the two would overstate what is kept.',
  },
];
