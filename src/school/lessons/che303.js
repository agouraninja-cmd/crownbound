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
  // ═════════════════════════════════════════════════════ Unit 2 · Practice

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'che303-5',
    title: 'Building U, fouling and measuring a real exchanger',
    minutes: 14,
    goals: [
      'Build an overall coefficient U from its film, wall and fouling resistances',
      'Work out the U a running exchanger has from its flows and temperatures',
      'Correct the temperature difference of a shell-and-tube exchanger with F',
    ],
    steps: [
      {
        say: 'In Lesson 1 you were handed U. Today you build it from its parts, and then measure one from a real exchanger’s temperatures.',
        board: {
          title: 'CHE 303 · Lesson 5: Building and measuring U',
          lines: [
            'Resistances in series add',
            '1/U = 1/h_i + R_wall + R_f + 1/h_o',
            'Measured U = Q / (A ΔT(lm))',
            'Shell-and-tube: multiply ΔT(lm) by F',
          ],
        },
      },
      { say: 'Think of heat crossing a tube wall as current through resistors in a row. Each resistance adds, and the biggest one controls the whole.' },
      {
        say: 'Here is a water heater with steam condensing outside thin tubes. Add the four resistances, then turn the sum upside down.',
        board: {
          title: 'Building U, worked',
          lines: [
            'Water inside: h_i = 1,000 W/(m²·K) → 1/h_i = 0.00100',
            'Steam outside: h_o = 10,000 → 1/h_o = 0.00010',
            'Thin steel wall: about 0.00005; fouling R_f = 0.00020',
            'Sum = 0.00135 m²·K/W',
            'U = 1 / 0.00135 = 741 W/(m²·K)',
          ],
        },
      },
      { say: 'Notice that the water film is most of the total. Improving the steam side would barely help. Speed up the water instead, or add area.' },
      {
        check: {
          ask: 'In that heater, which change raises U the most?',
          replies: ['Doubling h on the steam side', 'Doubling h on the water side', 'Using a thinner wall'],
          right: 1,
          why: 'The water film is 0.0010 of the 0.00135 total. Halving it saves 0.0005; halving the steam film saves only 0.00005. Always attack the biggest resistance.',
        },
      },
      {
        solve: {
          title: 'U from its parts',
          prompt: 'Oil inside the tubes has h_i = 300 W/(m²·K). Water outside has h_o = 1,500 W/(m²·K). Ignore the wall, and allow a fouling resistance of 0.0005 m²·K/W. What is U?',
          answer: 222.2,
          tolerance: 1.5,
          unit: 'W/(m²·K)',
          hints: [
            'Add the resistances: 1/300 + 1/1,500 + 0.0005.',
            '0.003333 + 0.000667 + 0.0005 = 0.0045. Now take 1 divided by that.',
          ],
          solution: '1/U = 1/300 + 1/1,500 + 0.0005 = 0.003333 + 0.000667 + 0.0005 = 0.0045 m²·K/W. U = 1 / 0.0045 = 222 W/(m²·K).',
          after: 'Right. The oil film is three quarters of the total, so the oil side is where to spend effort.',
        },
      },
      { say: 'That oil film is the bottleneck. On oil coolers, engineers put fins or turbulence inserts on the oil side for exactly that reason.' },
      { say: 'Fouling grows in service. Designers add a fouling allowance: extra area on day one, so the exchanger still does its duty when dirty.' },
      {
        say: 'See what a modest fouling resistance does to a good clean exchanger.',
        board: {
          title: 'Clean versus dirty',
          lines: [
            'Clean U = 800; add R_f = 0.0003: 1/U = 0.00155',
            'Dirty U = 645 W/(m²·K)',
            'Area needed rises by 800 / 645 = 1.24, so 24% more',
            'Typical R_f: about 0.0002 for treated water,',
            'up to about 0.001 for heavy oils',
          ],
        },
      },
      { say: 'Now go the other way. On a running plant you know the flows and temperatures, so you can work out the U the exchanger really has today.' },
      {
        lab: {
          title: 'Measuring U on a small exchanger',
          at: 0,
          intro: 'Come over to the demonstration table. There is a small counter-current tube exchanger here, 0.2 m² of area, with hot and cold water running.',
          steps: [
            {
              do: 'Read the four thermometers',
              see: 'Hot water, 0.05 kg/s, goes in at 60 °C and leaves at 40 °C. Cold water, 0.10 kg/s, comes in at 20 °C and leaves at 30 °C.',
            },
            {
              do: 'Work out the duty from each side',
              ask: 'With cp = 4.18 kJ/(kg·K), how much heat does the hot side give up?',
              replies: ['4.18 kW', '2.09 kW', '8.36 kW'],
              right: 0,
              why: 'Q = 0.05 × 4.18 × 20 = 4.18 kW. The cold side takes 0.10 × 4.18 × 10 = 4.18 kW too, so the balance closes and the readings can be trusted.',
            },
            {
              do: 'Find the log-mean gap',
              ask: 'The end gaps are 60 − 30 = 30 K and 40 − 20 = 20 K. What is ΔT(lm)?',
              replies: ['25.0 K', '24.7 K', '10.0 K'],
              right: 1,
              why: '(30 − 20) / ln(30/20) = 10 / 0.405 = 24.7 K. The plain average, 25 K, is close here, but it drifts further off as the two ends differ more.',
            },
            {
              do: 'Work out U',
              ask: 'U = Q / (A ΔT(lm)) = 4,180 / (0.2 × 24.7). About what is it?',
              replies: ['About 850 W/(m²·K)', 'About 85 W/(m²·K)', 'About 8,500 W/(m²·K)'],
              right: 0,
              why: '4,180 / 4.94 = 846 W/(m²·K). A reasonable number for water on both sides of a small tube.',
            },
          ],
          record: 'In your own words: why check that both sides give the same duty before you trust a measured U?',
          after: 'Engineers do this on big exchangers every few weeks. A falling U is the first sign of fouling.',
        },
      },
      {
        say: 'Most big plant exchangers are shell-and-tube. The flow is partly counter-current and partly parallel, so we correct the log-mean gap.',
        board: {
          title: 'Shell-and-tube exchangers',
          lines: [
            'Tubes inside a shell; baffles steer the shell fluid',
            'One shell pass, two tube passes: part counter, part parallel',
            'Correct the gap: ΔT = F × ΔT(lm, counter-current)',
            'F from charts or formulas; keep F above about 0.8',
          ],
        },
      },
      { say: 'F comes from charts in any heat-transfer handbook, or from your design program. If F falls below about 0.8, add a second shell in series.' },
      { say: 'Other shapes exist too. Plate exchangers stack thin pressed plates, give a high U in a small space, but dislike very high pressures.' },
      {
        check: {
          ask: 'A design has a counter-current ΔT(lm) of 40 K and a correction factor F = 0.9. What temperature difference goes into Q = U A ΔT?',
          replies: ['40 K', '44 K', '36 K'],
          right: 2,
          why: 'Multiply: 0.9 × 40 = 36 K. F is never above 1, because no real arrangement of passes beats pure counter-current flow.',
        },
      },
      {
        solve: {
          title: 'Area with a correction factor',
          prompt: 'A shell-and-tube exchanger must carry 500 kW. U = 600 W/(m²·K), the counter-current ΔT(lm) is 35 K, and F = 0.88. What area is needed?',
          answer: 27.06,
          tolerance: 0.2,
          unit: 'm²',
          hints: [
            'First correct the gap: 0.88 × 35 = 30.8 K.',
            'A = Q / (U × F × ΔT(lm)) = 500,000 / (600 × 30.8).',
          ],
          solution: 'Corrected gap = 0.88 × 35 = 30.8 K. A = 500,000 / (600 × 30.8) = 500,000 / 18,480 = 27.1 m². Without F you would have bought only 23.8 m², 12% too little.',
          after: 'Good. Forgetting F is a classic way to buy an exchanger that never quite does its job.',
        },
      },
      {
        note: {
          prompt: 'Write how you would find U from a running exchanger’s flows and temperatures.',
          example: 'Duty from one stream, check the other side matches, the log-mean gap from the two ends, then U = Q / (A ΔT(lm)).',
        },
      },
      { pause: PAUSE },
      { say: 'To close: U is resistances in series, the biggest one rules, fouling grows with time, and a plant’s own temperatures tell you its U today.' },
    ],
    recap: [
      '1/U = 1/h_i + R_wall + R_f + 1/h_o. The largest resistance controls U, so improve that side first.',
      'Fouling adds resistance over time. Designers add area up front as a fouling allowance.',
      'On a running exchanger: duty from the flows, check both sides agree, then U = Q / (A ΔT(lm)).',
      'Shell-and-tube exchangers need the correction F: Q = U A F ΔT(lm). Keep F above about 0.8.',
    ],
    words: [
      { term: 'resistances in series', means: 'resistances met one after another, which simply add' },
      { term: 'fouling allowance', means: 'extra area or resistance designed in so an exchanger still works when dirty' },
      { term: 'shell-and-tube exchanger', means: 'a bundle of tubes inside a shell, the most common plant exchanger' },
      { term: 'baffle', means: 'a plate in the shell that steers the shell-side fluid back and forth across the tubes' },
      { term: 'correction factor F', means: 'a number below 1 that adjusts the log-mean gap for passes that are not purely counter-current' },
      { term: 'plate exchanger', means: 'thin pressed plates stacked with the two fluids in alternate gaps' },
    ],
    homework: {
      deed: 'Build a U and area calculator in a spreadsheet and test it',
      how: '1. Open Google Sheets or Excel. 2. Make input cells for h_i, h_o, wall resistance and R_f, and a cell for U = 1 / (sum of resistances). 3. Add cells for the duty, the two end gaps, ΔT(lm), F and the area. 4. Test it against today’s answers: U = 741 and 222, area = 27.1 m². 5. Change R_f from 0.0002 to 0.0006 and write one line on how much the area grows. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'che303-6',
    title: 'Sizing an absorber: solvent rate and stages',
    minutes: 14,
    goals: [
      'Find the minimum solvent rate for a dilute absorber',
      'Count equilibrium stages with the absorption factor and the Kremser equation',
      'Turn stages into a height of packing',
    ],
    steps: [
      {
        say: 'In Lesson 3 you met absorption in words. Today you size one: how much solvent, and how many stages, to clean a gas to a target.',
        board: {
          title: 'CHE 303 · Lesson 6: Sizing an absorber',
          lines: [
            'Equilibrium, dilute: y = m x',
            'Minimum solvent: (L/G)min = m × fraction removed',
            'Absorption factor: A = L / (m G)',
            'Kremser equation: stages from A and the target',
          ],
        },
      },
      { say: 'We keep it dilute, below a few percent, so the gas and liquid flows barely change through the column. Then the sums stay simple.' },
      {
        say: 'The equilibrium line is Henry’s law written in mole fractions. Its slope, m, says how much the gas would rather stay a gas.',
        board: {
          title: 'The equilibrium line',
          lines: [
            'y = m x   (gas and liquid mole fractions)',
            'Large m: the gas dislikes the liquid, hard to absorb',
            'Small m: very soluble, easy to absorb',
            'Cooler liquid or higher pressure lowers m',
          ],
        },
      },
      { say: 'Why does pressure lower m? m is Henry’s constant divided by the total pressure. Double the pressure and the same gas fraction pushes twice as hard.' },
      {
        say: 'First, the least solvent that could ever do the job. Picture the liquid leaving in exact balance with the gas coming in.',
        board: {
          title: 'Minimum solvent, worked',
          lines: [
            'Gas in y = 0.020; target out 0.001 (95% removed)',
            'Clean water in, m = 1.5',
            'Richest liquid possible: x = 0.020 / 1.5 = 0.0133',
            '(L/G)min = (0.020 − 0.001) / 0.0133 = 1.425',
            'Design at 1.5 × minimum: L/G = 2.14',
          ],
        },
      },
      { say: 'At the minimum the column would have to be endlessly tall, so real designs run at about 1.2 to 2 times the minimum solvent rate.' },
      {
        check: {
          ask: 'The target rises from 95% to 99% removal, with the same gas and solvent. What happens to the minimum solvent rate?',
          replies: ['It rises a little, in the ratio 0.99 / 0.95', 'It stays the same', 'It falls'],
          right: 0,
          why: '(L/G)min = m × fraction removed, so it goes from 1.425 to 1.485. The number of stages climbs much more steeply than that, as you will see.',
        },
      },
      {
        solve: {
          title: 'Solvent flow for a design',
          prompt: 'A gas flow of 50 kmol/h must lose 90% of a solute. Clean solvent is used and m = 2.0. Design at 1.4 times the minimum. What solvent flow L is needed, in kmol/h?',
          answer: 126,
          tolerance: 1,
          unit: 'kmol/h',
          hints: [
            '(L/G)min = m × fraction removed = 2.0 × 0.90 = 1.8.',
            'Design L/G = 1.4 × 1.8 = 2.52. Multiply by G = 50.',
          ],
          solution: '(L/G)min = 2.0 × 0.90 = 1.8. Design L/G = 1.4 × 1.8 = 2.52. L = 2.52 × 50 = 126 kmol/h.',
          after: 'Right. Now we need to know how tall a column that solvent rate demands.',
        },
      },
      {
        say: 'For a dilute gas and a straight equilibrium line, the Kremser equation counts the stages in one line.',
        board: {
          title: 'Counting stages: Kremser',
          lines: [
            'A = L / (m G), and it must be above 1',
            'N = ln[ R (1 − 1/A) + 1/A ] / ln A',
            'R = (y_in − m x_in) / (y_out − m x_in)',
            'Clean solvent: R = y_in / y_out',
          ],
        },
      },
      { say: 'Worked: round the design up to L/G = 2.25, so A = 2.25 / 1.5 = 1.5. R = 0.020 / 0.001 = 20. The bracket is 20 × 1/3 + 2/3 = 7.33.' },
      { say: 'ln 7.33 = 1.99. Divide by ln 1.5, which is 0.405, and you get 4.9 equilibrium stages. Round up to 5.' },
      {
        solve: {
          title: 'Kremser stages',
          prompt: 'An absorber has an absorption factor A = 2.0 and uses clean solvent. The gas must go from y = 0.010 down to y = 0.0005. How many equilibrium stages are needed? A decimal is fine.',
          answer: 3.39,
          tolerance: 0.05,
          unit: 'stages',
          hints: [
            'R = 0.010 / 0.0005 = 20, and 1 − 1/A = 0.5.',
            'The bracket is 20 × 0.5 + 0.5 = 10.5. N = ln 10.5 / ln 2.',
          ],
          solution: 'R = 20. Bracket = 20 × (1 − 0.5) + 0.5 = 10.5. N = ln 10.5 / ln 2.0 = 2.351 / 0.693 = 3.39 equilibrium stages; build 4.',
          after: 'Good. More solvent, a bigger A, and fewer stages. But that solvent must later be stripped and pumped.',
        },
      },
      {
        check: {
          ask: 'Your absorption factor works out at 0.8. What does that tell you?',
          replies: ['The column will be short', 'No column height can remove most of the gas', 'Nothing; carry on'],
          right: 1,
          why: 'With A below 1, the liquid fills up before the gas is clean. Removal is capped below about A, here 80%. Raise L, cool the liquid or raise the pressure.',
        },
      },
      {
        say: 'Most absorbers are packed, not trayed. Turn stages into height with the HETP, the height of packing that does one stage’s work.',
        board: {
          title: 'Packed height',
          lines: [
            'Height = stages × HETP',
            'Random packing: HETP often about 0.5–1 m',
            'Or: height = HTU × NTU, from vendor data',
            'Add room for the liquid distributor and supports',
          ],
        },
      },
      { say: 'So 5 stages at an HETP of 0.6 meters is 3 meters of packing, plus space at the top and bottom for distributors, supports and disengaging.' },
      { say: 'Common mistakes: mixing ppm with mole fractions, forgetting that m changes with temperature, and using mass flows where the equations want moles.' },
      {
        explain: {
          ask: 'In your own words: what does the absorption factor A compare, and why must it be above 1?',
          look: ['solvent', 'equilibrium', 'slope', 'saturate', 'gas'],
          model: 'A compares how fast the liquid carries the solute away, L/G, with the slope of the equilibrium line, m. If A is below 1, the liquid saturates before the gas is clean, so no height of column reaches a high removal.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: the minimum solvent from the balance, a real rate above it, Kremser for the stages, and HETP for the height.' },
    ],
    recap: [
      'For a dilute absorber with clean solvent, (L/G)min = m × the fraction removed. Design at about 1.2 to 2 times it.',
      'A = L/(mG) must be above 1. Kremser: N = ln[R(1 − 1/A) + 1/A] / ln A, with R = y_in / y_out for clean solvent.',
      'A packed column’s height is the stages times the HETP, often 0.5 to 1 m, plus room for internals.',
      'Keep everything in moles and mole fractions, and use m at the column’s real temperature and pressure.',
    ],
    words: [
      { term: 'equilibrium line', means: 'the gas and liquid compositions that are in balance, y = m x for a dilute solute' },
      { term: 'minimum solvent rate', means: 'the least liquid flow that could reach the target, with an endless column' },
      { term: 'absorption factor', means: 'A = L/(mG): how fast the liquid can carry solute compared with the equilibrium slope' },
      { term: 'Kremser equation', means: 'a formula for the number of stages in a dilute absorber or stripper' },
      { term: 'HETP', means: 'height equivalent to a theoretical plate: the packing height that does one stage’s work' },
      { term: 'packing', means: 'rings or shaped sheets inside a column that spread the liquid into a large wetted surface' },
    ],
    homework: {
      deed: 'Size an absorber on paper and check it two ways',
      how: 'Size this absorber on paper or in a spreadsheet: gas 100 kmol/h at y = 0.015, 98% removal, clean water, m = 1.2, design at 1.5 times the minimum, HETP 0.7 m. Find (L/G)min, L, A, the Kremser stages and the packed height. Check: (L/G)min = 1.18, L ≈ 176 kmol/h, A ≈ 1.47, about 7.3 stages, about 5.1 m of packing. Then check your L with a solute balance: the solute caught must equal L times x_out.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'che303-7',
    title: 'Reflux, stages and duties for a real column',
    minutes: 14,
    goals: [
      'Find the minimum reflux of a two-component column with Underwood’s equation',
      'Estimate stages with Gilliland’s correlation and turn them into real trays',
      'Work out a column’s condenser and reboiler duties',
    ],
    steps: [
      {
        say: 'In Lesson 3 you found the flows and the fewest stages. Now we finish a design: the reflux, the real trays and the heat it takes.',
        board: {
          title: 'CHE 303 · Lesson 7: A real column',
          lines: [
            'Minimum reflux: Underwood',
            'Operating reflux: 1.2–1.5 × minimum',
            'Stages: Fenske for the fewest, Gilliland for the real number',
            'Real trays = stages ÷ tray efficiency',
            'Duties: vapor V = (R + 1) D',
          ],
        },
      },
      {
        say: 'First the minimum reflux. For a two-component feed that enters as boiling liquid, with steady α, Underwood’s result is a single line.',
        board: {
          title: 'Minimum reflux, worked',
          lines: [
            'Saturated liquid feed, constant α:',
            'R(min) = [x_D/z − α(1 − x_D)/(1 − z)] / (α − 1)',
            'α = 2.5, z = 0.40, x_D = 0.95',
            'R(min) = (2.375 − 0.208) / 1.5 = 1.44',
          ],
        },
      },
      { say: 'Below that reflux, no number of trays makes the split. At it, you would need endless trays, which is why real columns run above it.' },
      { say: 'Run at 1.3 times the minimum, so R = 1.88. Now Gilliland’s correlation links the stages to how far above the minimum you run.' },
      {
        say: 'Gilliland drew a chart from real columns, and Eduljee fitted it with one formula. Here it is with Nmin = 6.4 from Lesson 3.',
        board: {
          title: 'Gilliland, worked',
          lines: [
            'X = (R − Rmin) / (R + 1) = 0.434 / 2.88 = 0.151',
            'Y = 0.75 (1 − X^0.567) = 0.49   (Eduljee’s fit)',
            'Y = (N − Nmin) / (N + 1), with Nmin = 6.4',
            'N = (Nmin + Y) / (1 − Y) = 13.6 stages',
          ],
        },
      },
      { say: 'Normal reflux gives roughly twice the fewest stages. That is a handy sanity check on any column design you see.' },
      { say: 'Those are equilibrium stages. Real trays do not reach balance, so divide by an overall tray efficiency, often 50 to 80 percent.' },
      {
        check: {
          ask: 'A column needs 12 equilibrium stages, and its trays are 60% efficient. How many real trays?',
          replies: ['7', '20', '12'],
          right: 1,
          why: '12 / 0.6 = 20. An efficiency below 1 means more real trays, never fewer. Multiplying by 0.6 instead of dividing is the usual slip.',
        },
      },
      { say: 'Efficiency comes from data on similar columns or from correlations such as O’Connell’s, which uses α and the liquid’s viscosity.' },
      {
        lab: {
          title: 'Reflux at the demonstration still',
          at: 0,
          intro: 'Come over to the demonstration table. The little glass column on the still has a reflux head that splits the liquid from its condenser.',
          steps: [
            {
              do: 'Run at total reflux for ten minutes',
              see: 'Nothing is taken off. Vapor rises, condenses and all of it runs back. The top thermometer settles at about 78 °C, the boiling point of the ethanol-water azeotrope.',
            },
            {
              do: 'Open the head to a reflux ratio of 5',
              ask: 'Five parts now go back for every part taken off. What happens to the top temperature?',
              replies: ['It stays exactly the same', 'It drops sharply', 'It creeps up as the top holds a little more water'],
              right: 2,
              why: 'Less liquid running back means fewer effective stages, so the top carries a little more water and runs a touch warmer.',
            },
            {
              do: 'Open it further, to a reflux ratio of 1',
              ask: 'What will the distillate be like now?',
              replies: ['Weaker in ethanol, but coming off faster', 'Stronger in ethanol', 'No change at all'],
              right: 0,
              why: 'Low reflux takes product off faster but with fewer effective stages, so the purity falls. That is the trade on every column.',
            },
            {
              do: 'Look at the heater setting',
              see: 'The heater power never changed. At the same boil-up, more reflux means less product an hour. In a plant you hold the product rate and pay for reflux with steam.',
            },
          ],
          record: 'In your own words: what does raising the reflux ratio buy you, and what does it cost?',
          after: 'Operators turn exactly that knob every day, trading purity against steam.',
        },
      },
      { say: 'Now the heat. Everything that reaches the condenser was boiled at the bottom, so the vapor flow sets both duties.' },
      {
        say: 'Take Lesson 3’s column, with D = 38.9 kmol/h, and run it at R = 1.88.',
        board: {
          title: 'Duties, worked',
          lines: [
            'Vapor up the top: V = (R + 1) D = 2.88 × 38.9 = 112 kmol/h',
            'Condenser: Q_c = V × λ (heat of condensing)',
            'λ = 40 MJ/kmol: Q_c = 4,480 MJ/h = 1.24 MW',
            'Reboiler, boiling-liquid feed: about the same duty',
          ],
        },
      },
      { say: 'This is why reflux matters to the budget. Every extra unit of reflux is vapor you boil with steam and condense with cooling water.' },
      {
        solve: {
          title: 'Minimum reflux',
          prompt: 'A boiling-liquid feed is 50 mol% light, α = 3.0, and the distillate must be 98 mol% light. Use R(min) = [x_D/z − α(1 − x_D)/(1 − z)] / (α − 1). What is R(min)?',
          answer: 0.92,
          tolerance: 0.01,
          hints: [
            'x_D/z = 0.98 / 0.50 = 1.96. And α(1 − x_D)/(1 − z) = 3.0 × 0.02 / 0.50 = 0.12.',
            '(1.96 − 0.12) / (3.0 − 1).',
          ],
          solution: 'x_D/z = 1.96; α(1 − x_D)/(1 − z) = 0.12. R(min) = (1.96 − 0.12) / 2.0 = 0.92. Run at 1.2 to 1.5 times that: R about 1.1 to 1.4.',
          after: 'Right. A high α makes for a small minimum reflux and a cheap column.',
        },
      },
      {
        solve: {
          title: 'Reboiler duty',
          prompt: 'A column makes D = 50 kmol/h at a reflux ratio of 2.0. The heat of vaporization is 35 MJ/kmol, and the feed enters as boiling liquid. What is the reboiler duty, in MW?',
          answer: 1.46,
          tolerance: 0.02,
          unit: 'MW',
          hints: [
            'V = (R + 1) D = 3 × 50 = 150 kmol/h.',
            'Q = 150 × 35 = 5,250 MJ/h. Divide by 3,600 seconds to get MJ/s, which is MW.',
          ],
          solution: 'V = (2.0 + 1) × 50 = 150 kmol/h. Q = 150 × 35 = 5,250 MJ/h. 5,250 / 3,600 = 1.46 MJ/s = 1.46 MW.',
          after: 'Good. That number, times the hours a year and the price of steam, is the column’s energy bill.',
        },
      },
      {
        check: {
          ask: 'Two designs make the same product. One runs at 1.2 × Rmin with 30 trays, the other at 2 × Rmin with 18. When does the first one win?',
          replies: ['When steam is costly and the plant runs for years', 'When steel is costly and steam is cheap', 'Never; fewer trays always win'],
          right: 0,
          why: 'The first costs more steel once but less steam every hour. Over years of running, energy usually dominates, which is why 1.2 to 1.5 × Rmin is the rule of thumb.',
        },
      },
      { say: 'One caution. These short methods assume steady α and steady molar flows. For close-boiling or non-ideal mixtures, check with a process simulator.' },
      {
        note: {
          prompt: 'Write the steps from a feed to a tray count and duties, in order.',
          example: 'Balances for D and B, Fenske for Nmin, Underwood for Rmin, choose R, Gilliland for N, divide by efficiency, then V = (R + 1) D for the duties.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: Underwood sets the floor on reflux, Gilliland turns your reflux into stages, efficiency into trays, and vapor into the energy bill.' },
    ],
    recap: [
      'Underwood, boiling-liquid feed: R(min) = [x_D/z − α(1 − x_D)/(1 − z)] / (α − 1). Run at 1.2 to 1.5 times it.',
      'Gilliland links stages to reflux; at normal reflux a column needs roughly twice its fewest stages.',
      'Real trays = equilibrium stages ÷ tray efficiency, often 50 to 80 percent.',
      'Vapor V = (R + 1) D sets the condenser and reboiler duties, and so the energy bill.',
    ],
    words: [
      { term: 'minimum reflux', means: 'the reflux ratio at which the split would need endless stages' },
      { term: 'Underwood equation', means: 'a short method for a column’s minimum reflux' },
      { term: 'Gilliland correlation', means: 'a chart, fitted by formulas, linking stages to the reflux used' },
      { term: 'tray efficiency', means: 'how close a real tray comes to a full equilibrium stage' },
      { term: 'boil-up', means: 'the vapor made by the reboiler and sent up the column' },
      { term: 'reboiler duty', means: 'the heat the reboiler must supply, usually from steam' },
      { term: 'condenser duty', means: 'the heat removed at the top to turn the vapor back to liquid' },
    ],
    homework: {
      deed: 'Design a column from feed to energy bill on one page',
      how: 'Take: feed 100 kmol/h, boiling liquid, z = 0.50, x_D = 0.95, x_B = 0.05, α = 2.0, λ = 35 MJ/kmol, tray efficiency 65%. On paper or in a spreadsheet find D, Nmin (Fenske), Rmin (Underwood), R = 1.3 Rmin, N (Gilliland with Eduljee’s fit), real trays and the reboiler duty in MW. Check yourself: D = 50, Nmin ≈ 8.5, Rmin = 1.7, N ≈ 17.5, about 27 real trays and about 1.6 MW. Save the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'che303-8',
    title: 'Checking your work: the mistakes that sink a design',
    minutes: 13,
    goals: [
      'Check a design by closing both sides of every balance',
      'Spot a negative end gap and other impossible answers',
      'Use rules of thumb as quick sanity checks',
    ],
    steps: [
      {
        say: 'You can now size exchangers, absorbers and columns. Today you learn to catch your own mistakes before a reviewer, or a plant, does.',
        board: {
          title: 'CHE 303 · Lesson 8: Check your work',
          lines: [
            'Close every balance two ways',
            'Units: m², not cm²; watts, not kJ/h',
            'Temperatures must make sense at both ends',
            'Hold each answer up to a rule of thumb',
          ],
        },
      },
      { say: 'Most wrong answers in design reviews are not deep. They are a unit slip, a sign the wrong way round, or a number that could never happen.' },
      {
        say: 'The first check is whether the temperatures can happen at all. In parallel flow, the cold stream can never leave hotter than the hot stream leaves.',
        board: {
          title: 'Can the temperatures happen?',
          lines: [
            'Hot: 150 → 60 °C. Cold: 40 → 120 °C',
            'Parallel flow: cold out above hot out. Impossible',
            'Counter-current: ends 150 − 120 = 30 K, 60 − 40 = 20 K',
            'Cold out above hot out is a "temperature cross"',
            'Every end gap must stay above zero, ideally above 10 K',
          ],
        },
      },
      {
        check: {
          ask: 'A design gives counter-current end gaps of 45 K and −5 K. What do you conclude?',
          replies: ['Use the absolute value, 5 K', 'It is impossible as drawn; one end gap is negative', 'The log-mean is about 20 K, so it is fine'],
          right: 1,
          why: 'A negative gap means the cold stream would have to get hotter than the hot stream at that end. Change the outlet targets, add a shell, or split the duty.',
        },
      },
      { say: 'The smallest gap you allow, the minimum approach, is a choice. Around 10 K is common for liquids; refrigeration uses less because cold is costly.' },
      {
        say: 'Next, always find the second stream’s outlet from the duty. A designer who gives the duty without it has not finished.',
        board: {
          title: 'The other side of the balance',
          lines: [
            'Hot oil: 2.0 kg/s, cp = 2.0 kJ/(kg·K), in at 120 °C',
            'It must give 334.4 kW to the water from Lesson 1',
            'Its drop: 334.4 / (2.0 × 2.0) = 83.6 K',
            'Oil out at 36.4 °C; ends 60 K and 16.4 K: allowed',
          ],
        },
      },
      {
        solve: {
          title: 'Outlet temperature of the other stream',
          prompt: 'An exchanger heats 1.5 kg/s of water (cp 4.18 kJ/(kg·K)) from 25 to 65 °C using hot oil, 3.0 kg/s with cp 2.2 kJ/(kg·K), entering at 150 °C. At what temperature does the oil leave?',
          answer: 112,
          tolerance: 0.3,
          unit: '°C',
          hints: [
            'Duty from the water: Q = 1.5 × 4.18 × 40 = 250.8 kW.',
            'The oil drops 250.8 / (3.0 × 2.2) = 38.0 K. Subtract from 150.',
          ],
          solution: 'Q = 1.5 × 4.18 × 40 = 250.8 kW. Oil drop = 250.8 / 6.6 = 38.0 K. Oil out = 150 − 38.0 = 112.0 °C. Counter-current ends: 150 − 65 = 85 K and 112 − 25 = 87 K. Both positive.',
          after: 'Good. Now, and only now, size the area.',
        },
      },
      { say: 'Then check its ends: 85 K and 87 K, counter-current. Both are positive and sensible. Only then is it worth working out the area.' },
      {
        solve: {
          title: 'Find the unit slip',
          prompt: 'A report says a cooler takes 360,000 kJ/h, with U = 500 W/(m²·K) and ΔT(lm) = 20 K, and gives the area as 36,000 m². What is the right area?',
          answer: 10,
          tolerance: 0.1,
          unit: 'm²',
          hints: [
            'Turn the duty into watts: 360,000 kJ/h ÷ 3,600 s/h = 100 kJ/s = 100,000 W.',
            'A = 100,000 / (500 × 20).',
          ],
          solution: '360,000 kJ/h = 360,000,000 J / 3,600 s = 100,000 W. A = 100,000 / (500 × 20) = 10 m². The report treated kJ/h as kilowatts and was off by 3,600 times.',
          after: 'Right. Hours hide in many data sheets. Turn every duty into watts first.',
        },
      },
      { say: 'That report was off by a factor of 3,600. Kilojoules per hour must be divided by 3.6 to give watts.' },
      {
        say: 'Last, compare with what real equipment does. These ranges come up again and again.',
        board: {
          title: 'Rules of thumb as sanity checks',
          lines: [
            'Water-to-water U: about 800–1,500 W/(m²·K)',
            'Gas-to-gas U: about 10–50 W/(m²·K)',
            'Reflux: 1.2–1.5 × minimum; trays 50–80% efficient',
            'HETP: about 0.5–1 m',
            'D: liquids about 10⁻⁹ m²/s, gases about 10⁻⁵',
          ],
        },
      },
      { say: 'If your answer is a hundred times off one of these, stop. You have very likely dropped a factor of 1,000 or a square somewhere.' },
      {
        check: {
          ask: 'Your absorber design needs 0.3 equilibrium stages. What is the most likely story?',
          replies: ['A wonderfully good solvent', 'A slip in the inputs, such as ppm mixed with mole fractions', 'A normal result for a dilute gas'],
          right: 1,
          why: 'Real absorbers need at least a stage or two. A fraction of a stage means a slip in R, m or A. Recheck the inputs before you trust it.',
        },
      },
      { say: 'Write your checks down beside the answer. A reviewer trusts a sheet that shows the balance closing more than one with only a final number.' },
      { say: 'A good habit is one check line under every result: the units, the second side of the balance, and how it compares with a rule of thumb.' },
      {
        explain: {
          ask: 'In your own words: name three checks you would do on an exchanger design before you hand it in.',
          look: ['balance', 'units', 'temperature', 'gap', 'rule of thumb'],
          model: 'I would check that the hot and cold sides give the same duty, that every unit is in watts and square meters, and that no end gap is negative or tiny. Then I would compare U and the area with rules of thumb.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: close both sides, convert every unit, never let an end gap go negative, and hold each answer up against a rule of thumb.' },
    ],
    recap: [
      'Find both streams’ outlets from the duty, and check that the hot and cold sides carry the same heat.',
      'No end gap may be zero or negative, or the design is impossible. A temperature cross needs true counter-current flow or more shells.',
      'Turn every duty into watts and every area into square meters before you divide.',
      'Compare each answer with rules of thumb. A hundredfold miss means a lost factor, not a breakthrough.',
    ],
    words: [
      { term: 'temperature cross', means: 'the cold stream leaving hotter than the hot stream leaves: possible only in counter-current flow, and in shell-and-tube it needs several shells' },
      { term: 'minimum approach', means: 'the smallest temperature gap allowed anywhere in an exchanger' },
      { term: 'sanity check', means: 'a quick test of whether an answer is even possible or reasonable' },
      { term: 'rule of thumb', means: 'a range from experience that most real equipment falls inside' },
      { term: 'design review', means: 'a check of a design by other engineers before it is built' },
    ],
    homework: {
      deed: 'Recheck three problems from this unit and log each check',
      how: 'Pick three problems from Lessons 5 to 7. Redo each one on paper without looking at the answer. Under each, write a check line: the units, the second side of the balance, and a rule of thumb it fits. If one fails, find the slip and write what it was. Save or photograph the page.',
    },
  },
  // ═════════════════════════════════════════════════════ Unit 3 · On the Job

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'che303-9',
    title: 'On the job: a fouled exchanger and when to clean it',
    minutes: 14,
    goals: [
      'Trend an exchanger’s U from plant data to track fouling',
      'Weigh the cost of cleaning against the cost of the lost heat',
      'Report a clean-or-wait recommendation in a short email',
    ],
    steps: [
      {
        say: 'Today you are a process engineer at a refinery. Your manager writes: the furnace is burning more fuel, and the preheat train may be fouling.',
        board: {
          title: 'CHE 303 · Lesson 9: The fouled exchanger',
          lines: [
            'The request: “Our crude preheat is falling off. Why?”',
            'The data: flows and temperatures from the historian',
            'The tool: a spreadsheet trend of U',
            'The output: a clean-or-wait email to your manager',
          ],
        },
      },
      { say: 'Refineries warm crude oil with heat from hot product streams before the furnace. When those exchangers foul, the furnace makes up the loss.' },
      { say: 'Plant data lives in a process historian, such as AVEVA PI, which logs every sensor every few seconds. You export daily averages to a spreadsheet.' },
      {
        say: 'Then you turn each day’s numbers into a U, exactly as you did at the demonstration table in Lesson 5.',
        board: {
          title: 'U from the data',
          lines: [
            'Each day: duty from the cold side, Q = m cp ΔT',
            'Check that the hot side agrees within about 5%',
            'ΔT(lm) from the four temperatures',
            'U = Q / (A × F × ΔT(lm))',
            'Plot U against days since the last cleaning',
          ],
        },
      },
      { say: 'If the two sides disagree by much, a meter is wrong. Flag it and ask the instrument technicians to check it before you blame fouling.' },
      {
        check: {
          ask: 'The cold side says 2.0 MW and the hot side says 2.6 MW. What is your first move?',
          replies: ['Average them and carry on', 'Suspect a bad flow or temperature reading and get it checked', 'Report heavy fouling'],
          right: 1,
          why: 'A 30% gap is not fouling; fouling cannot make heat vanish. One measurement is off, so find it before you trust any U you compute.',
        },
      },
      {
        say: 'Once the U trend is trustworthy, turn it into a fouling resistance. That number grows with time, and its slope tells you how fast.',
        board: {
          title: 'Fouling resistance',
          lines: [
            'R_f = 1/U(today) − 1/U(clean)',
            'Clean U = 400; today U = 300',
            'R_f = 0.00333 − 0.00250 = 0.00083 m²·K/W',
            'Plot R_f against time to see how fast it builds',
          ],
        },
      },
      {
        solve: {
          title: 'Fouling from two values of U',
          prompt: 'An exchanger had U = 600 W/(m²·K) when clean. Today it measures 450. What fouling resistance has built up, in m²·K/W? Give it as a decimal, such as 0.0005.',
          answer: 0.000556,
          tolerance: 0.00001,
          unit: 'm²·K/W',
          hints: [
            'R_f = 1/450 − 1/600.',
            '1/450 = 0.002222 and 1/600 = 0.001667.',
          ],
          solution: 'R_f = 1/450 − 1/600 = 0.002222 − 0.001667 = 0.000556 m²·K/W. That is more than most design allowances, so it is worth looking at cleaning.',
          after: 'Right. Fouling, measured, as one number you can trend.',
        },
      },
      { say: 'Now the money. The lost duty is made up in the furnace. Fuel is bought by the gigajoule, so turn the lost heat into gigajoules a day.' },
      {
        say: 'Here is how the case works out for one exchanger.',
        board: {
          title: 'Cost of the lost heat',
          lines: [
            'Lost duty: 1.5 MW, made up in a furnace 85% efficient',
            'Fuel: 1.5 / 0.85 = 1.76 MW = 152 GJ a day',
            'At $4 per GJ: about $610 a day',
            'Cleaning: about $60,000, with the exchanger bypassed',
          ],
        },
      },
      {
        solve: {
          title: 'Days of loss that equal a cleaning',
          prompt: 'Fouling costs $610 a day in extra fuel. A cleaning costs $60,000, all in. How many days of the current loss add up to the cost of the cleaning?',
          answer: 98.4,
          tolerance: 1,
          unit: 'days',
          hints: [
            'Divide the cleaning cost by the daily loss.',
            '60,000 / 610.',
          ],
          solution: '60,000 / 610 = 98.4 days. If the exchanger would stay this dirty for more than about 98 days, cleaning pays. Fouling comes back gradually, so a fuller study models its rate.',
          after: 'That is the shape of the decision. A fuller study picks the cleaning interval that makes the total smallest.',
        },
      },
      { say: 'Fouling returns gradually after a cleaning, so the real saving is smaller. Engineers model the fouling rate and choose a cleaning interval.' },
      { say: 'Safety: cleaning means isolating, draining and opening equipment. That runs under lockout and tagout and permit procedures, done by trained crews.' },
      {
        check: {
          ask: 'Before the tube bundle is pulled, who confirms the exchanger is isolated, drained and safe to open?',
          replies: ['The process engineer, from the trend', 'The trained operations and maintenance crew, under the site’s permits', 'Nobody, if it is small'],
          right: 1,
          why: 'Isolation is done and verified by the people trained and authorized for it, following written procedures. Your job is the case for cleaning, not the valves.',
        },
      },
      {
        say: 'Last, the email. Managers read the first lines and decide. Put the answer first and the evidence after it.',
        board: {
          title: 'The email',
          lines: [
            'Subject: what you recommend, in a few words',
            'First line: the recommendation and when',
            'Then: the evidence (the U trend, the cost a day)',
            'Then: the cost and risk of acting',
            'Close: what you need, and by when',
          ],
        },
      },
      {
        code: {
          title: 'Email your manager',
          kind: 'write',
          prompt: 'Write a short email (80 to 170 words) recommending whether to clean exchanger E-104. Use the numbers from class: U fell from 600 to 450, the loss costs about $610 a day, and a cleaning costs about $60,000. Start with a Subject line.',
          starter: 'The exchanger is dirty I think we should clean it.',
          tests: [
            { name: '80 to 170 words', words: [80, 170] },
            { name: 'Has a Subject line', uses: '^Subject:', flags: 'im' },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Names the exchanger', uses: 'E-104', flags: 'i' },
            { name: 'Gives the U values', uses: '450' },
            { name: 'Gives the cost a day', uses: '610' },
            { name: 'Gives the cleaning cost', uses: '60,000|60000|\\$60k', flags: 'i' },
          ],
          hints: [
            'Start: “Subject: Recommend cleaning E-104 at the next window”. Then one line with the recommendation.',
            'Next the evidence (U from 600 to 450, $610 a day), then the cost ($60,000, about 98 days of loss), then what you need.',
          ],
          solution: 'Subject: Recommend cleaning E-104 at the next window\n\nHi Dana,\n\nI recommend we clean exchanger E-104 at the next planned window, within the month.\n\nIts U has fallen from 600 W/(m²·K) when clean to 450 today, and both sides of the balance agree, so this is fouling, not a bad meter. The lost heat is made up in the furnace at about $610 a day in fuel.\n\nA cleaning costs about $60,000, which equals roughly 98 days of the current loss. The exchanger has been fouling steadily, so waiting will cost more each week.\n\nCould you approve the work order this week so maintenance can plan the isolation? I can send the trend sheet.\n\nThanks,\nSam',
          review: 'Looks for the recommendation in the first lines, the evidence with real numbers, the cost of acting, and a clear request.',
          after: 'A manager can say yes to that in a minute. That is the goal.',
        },
      },
      {
        note: {
          prompt: 'Write the steps from historian data to a cleaning recommendation.',
          example: 'Export the data, check both sides agree, compute U and R_f each day, trend them, price the lost heat, compare with the cleaning cost, write the email.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: trust the data only once both sides agree, track fouling as a resistance, turn it into dollars, and put the answer first.' },
    ],
    recap: [
      'Compute U from plant data only after the hot and cold duties agree; a big gap means a bad instrument, not fouling.',
      'Fouling resistance R_f = 1/U(today) − 1/U(clean). Trend it to see how fast it builds.',
      'Turn lost duty into fuel and dollars a day, and compare with the cost of a cleaning.',
      'Isolation and opening are done by trained crews under permits. The engineer’s job is the case and the email.',
    ],
    words: [
      { term: 'process historian', means: 'a database that records every plant sensor over time' },
      { term: 'preheat train', means: 'a series of exchangers that warm a feed with hot product streams' },
      { term: 'fouling resistance', means: 'R_f: the extra resistance to heat flow added by deposits' },
      { term: 'lockout/tagout', means: 'locking and tagging energy sources off so equipment cannot start or release energy during work' },
      { term: 'work order', means: 'the request that schedules and approves maintenance work' },
    ],
    homework: {
      deed: 'Trend a U from sample data and write the email',
      how: '1. In a spreadsheet, make 10 days of data for one exchanger: area 50 m², a cold stream of 10 kg/s water heated from 30 °C to an outlet that falls from 70 to 61 °C over the days, with the hot stream entering at 150 °C and leaving at a temperature that rises from 100 to about 111 °C (so both sides of the balance agree). Take the duty from the cold side. 2. Compute the duty, ΔT(lm), U and R_f each day, and chart U against day. 3. Write a 100-word email to an imaginary manager recommending clean or wait, with the numbers. Save both.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'che303-10',
    title: 'On the job: a scrubber that must meet its permit',
    minutes: 14,
    goals: [
      'Work out a scrubber’s removal efficiency and its emission rate',
      'Diagnose a scrubber from its liquid flow and pressure drop',
      'Keep honest records and write a short incident summary',
    ],
    steps: [
      {
        say: 'Today you are the environmental engineer at a fertilizer plant. A packed scrubber cleans ammonia out of a vent before it reaches the air.',
        board: {
          title: 'CHE 303 · Lesson 10: The scrubber and its permit',
          lines: [
            'The site: a plant venting air with ammonia',
            'The permit: a limit on what may leave the stack',
            'The equipment: a packed scrubber using water',
            'The job: show it complies, or fix it',
          ],
        },
      },
      { say: 'In the U.S., most air permits are issued by the state agency under the Clean Air Act. A permit sets the limits, how you monitor and what you report.' },
      {
        say: 'Two numbers matter most: how much of the ammonia the scrubber takes out, and how much still leaves.',
        board: {
          title: 'Removal and emission',
          lines: [
            'Efficiency = (C in − C out) / C in',
            'In 500 ppm, out 20 ppm: 96% removed',
            'Emission rate = gas flow × concentration out',
            'Report in the permit’s units, often pounds per hour',
          ],
        },
      },
      {
        solve: {
          title: 'Removal efficiency',
          prompt: 'A scrubber takes in air at 800 ppm ammonia and lets out 30 ppm. What percent of the ammonia is removed?',
          answer: 96.25,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Efficiency = (in − out) / in.',
            '(800 − 30) / 800 = 770 / 800.',
          ],
          solution: '(800 − 30) / 800 = 0.9625, so 96.25% is removed. In the Kremser terms of Lesson 6, R = 800 / 30 = 26.7.',
          after: 'Right. Permits are written either as a removal percentage or as a mass rate leaving the stack, so you need both.',
        },
      },
      { say: 'Ammonia gas burns the eyes and lungs. Work near it calls for gas monitors, the safety data sheet, and the protective gear the site requires.' },
      {
        lab: {
          title: 'Troubleshooting the scrubber',
          at: 2,
          intro: 'Come over to the reactor column. Rahul is running it as a scrubber, and the outlet reading has been creeping up.',
          steps: [
            {
              do: 'Read the outlet analyzer',
              see: 'The outlet has risen from 15 ppm last week to 40 ppm today. The inlet is still about 500 ppm.',
            },
            {
              do: 'Check the water flow meter',
              ask: 'The water is at half its usual flow. What does that do to the absorption factor A = L/(mG)?',
              replies: ['A halves, so removal falls', 'A doubles', 'A does not depend on the water flow'],
              right: 0,
              why: 'A is proportional to the liquid flow L. Half the water, half of A: less solvent for each mole of gas, so more ammonia slips through.',
            },
            {
              do: 'Open the part-closed valve and watch',
              see: 'The water flow returns to normal and the outlet falls back to about 15 ppm within minutes. The pressure drop across the packing stays steady and low.',
            },
            {
              do: 'Push the air rate well past normal',
              ask: 'The pressure drop shoots up and liquid collects above the packing. What is happening?',
              replies: ['Flooding: the rising gas holds the liquid up', 'Weeping: liquid falling through holes', 'Normal running at high load'],
              right: 0,
              why: 'At too high a gas rate the liquid cannot run down against it. The column floods, the pressure drop soars and separation fails. Back the gas off.',
            },
            {
              do: 'Back the air off to normal',
              see: 'The liquid drains, the pressure drop returns to its usual value, and the outlet reads 15 ppm again.',
            },
          ],
          record: 'In your own words: what two things would you check first if a scrubber’s outlet reading rose?',
          after: 'Low liquid flow and flooding are the two commonest scrubber faults, and the gauges showed you both.',
        },
      },
      { say: 'The pressure gauge is a scrubber’s pulse. A slow rise over weeks can mean the packing is fouling with scale or solids.' },
      { say: 'Packed columns are designed to run at roughly 70 to 80 percent of their flooding gas rate, with enough liquid to wet all the packing.' },
      {
        check: {
          ask: 'The outlet rises but the water flow and the pressure drop are both normal. What is a reasonable next suspect?',
          replies: ['The weather', 'A blocked liquid distributor or damaged packing, or the analyzer’s calibration', 'Too much water'],
          right: 1,
          why: 'If the liquid does not spread evenly, part of the packing stays dry and gas slips past. Check the analyzer’s calibration first; it is the cheapest check.',
        },
      },
      {
        say: 'Now the emission rate. Turn the gas flow into moles, then take the ammonia’s share.',
        board: {
          title: 'Emission rate, worked',
          lines: [
            'Gas: 2,000 m³/h at 25 °C, outlet 15 ppm NH₃',
            'At 25 °C and 1 atm, 1 mol of gas fills about 0.0245 m³',
            'Gas: 2,000 / 0.0245 = 81,600 mol/h',
            'NH₃: 81,600 × 15 × 10⁻⁶ = 1.22 mol/h = 20.8 g/h',
          ],
        },
      },
      {
        solve: {
          title: 'Stack emission',
          prompt: 'A vent carries 4,900 m³/h of air at 25 °C with 20 ppm ammonia by volume. How many grams of ammonia leave per hour? Take 0.0245 m³ per mole of gas and 17 g/mol for ammonia.',
          answer: 68,
          tolerance: 0.5,
          unit: 'g/h',
          hints: [
            'Moles of gas: 4,900 / 0.0245 = 200,000 mol/h.',
            'Ammonia: 200,000 × 20 × 10⁻⁶ = 4 mol/h. Multiply by 17 g/mol.',
          ],
          solution: '4,900 / 0.0245 = 200,000 mol/h of gas. 200,000 × 20 × 10⁻⁶ = 4.0 mol/h of ammonia. 4.0 × 17 = 68 g/h, about 0.15 lb/h.',
          after: 'Good. ppm by volume is a mole fraction times a million, which is why we went through moles.',
        },
      },
      { say: 'Records matter as much as numbers. Permits require logs of readings, calibrations, upsets and what you did about them.' },
      { say: 'Those logs are legal records. Inspectors can ask for them, and a missing day must be explained, not quietly filled in.' },
      {
        check: {
          ask: 'The outlet analyzer was down for six hours during an upset. What do you do?',
          replies: ['Leave the gap out of the log', 'Log the gap and the upset, and report them as the permit requires', 'Fill the gap with last week’s readings'],
          right: 1,
          why: 'Gaps and upsets are recorded and reported as the permit says. Filling in or hiding data is falsifying records, which is unethical and illegal.',
        },
      },
      { say: 'Engineering codes of ethics, such as the NSPE Code, put the public’s safety and health first. You never adjust data to look compliant.' },
      {
        say: 'Then you write it up for the plant manager. Notice the shape: it is an incident summary.',
        board: {
          title: 'Incident summary',
          lines: [
            'What happened: the outlet rose from 15 to 40 ppm',
            'Cause: the water flow was halved by a part-closed valve',
            'Fix: the flow was restored; the outlet is back to 15 ppm',
            'Permit: say plainly whether the limit held',
            'Prevent: add a low-flow alarm on the water line',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the five parts of an incident summary in your own words.',
          example: 'What happened, why, what we did, whether the limit held, and how we stop it happening again.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: measure removal in and out, turn ppm into mass for the permit, watch the liquid flow and pressure drop, and report honestly.' },
    ],
    recap: [
      'Removal efficiency = (C in − C out) / C in. Emission rate = gas flow in moles × the outlet mole fraction × molar mass.',
      'Low liquid flow lowers A and lets gas slip; too much gas floods the packing and the pressure drop soars.',
      'Log every reading, calibration, gap and upset, and report them as the permit requires. Never adjust data.',
      'An incident summary says what happened, why, what was done, whether the limit held, and how to prevent it.',
    ],
    words: [
      { term: 'scrubber', means: 'an absorber used to clean a pollutant out of a gas stream' },
      { term: 'air permit', means: 'a legal document setting what a site may emit and how it must monitor and report' },
      { term: 'ppm by volume', means: 'parts per million by volume: for gases, a mole fraction times a million' },
      { term: 'flooding', means: 'gas flow so high that liquid cannot run down the column, which then stops working' },
      { term: 'pressure drop', means: 'the fall in gas pressure across the packing or trays, a key health sign' },
      { term: 'incident summary', means: 'a short report of what went wrong, why, the fix and the prevention' },
    ],
    homework: {
      deed: 'Look up a real facility’s air compliance record and summarize it',
      how: '1. Go to the EPA’s ECHO site (Enforcement and Compliance History Online). 2. Search for an industrial facility in your county or state. 3. Open its Detailed Facility Report and find its air program section. 4. Write five lines: the facility, what it makes, which air programs apply, whether it shows violations in the last three years, and one question you would ask its environmental engineer. Save the page.',
      link: 'https://echo.epa.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'che303-11',
    title: 'On the job: an off-spec column on the night shift',
    minutes: 14,
    goals: [
      'Diagnose an off-spec distillation column from its balance and pressure drop',
      'Name the common column faults: flooding, weeping, foaming, too little reflux',
      'Tell a repair from a change that needs management of change, and hand off a shift',
    ],
    steps: [
      {
        say: 'You are the unit engineer at an ethanol plant. At 6 a.m. the night shift calls: the rectifier’s top product has slipped below spec.',
        board: {
          title: 'CHE 303 · Lesson 11: The off-spec column',
          lines: [
            'The call: top product 80 mol% ethanol; the spec is 85',
            'The tools: the control screens, lab samples, a simulator',
            'The rules: management of change and permits',
            'The output: a fix and a handoff to the next shift',
          ],
        },
      },
      { say: 'Operators run the plant from a distributed control system, the DCS. Its screens show every flow, temperature and pressure, live and trended.' },
      {
        say: 'Start with a balance. If it does not close, a meter or a sample is wrong, and nothing else you conclude can be trusted.',
        board: {
          title: 'First: the balance',
          lines: [
            'Feed 100 kmol/h at 40% ethanol: 40 kmol/h of ethanol',
            'Distillate 45 kmol/h at 80%: 36 out of the top',
            'So the bottoms, 55 kmol/h, carry 4.0: x_B = 7.3%',
            'The lab says the bottoms are 7.2%: the balance closes',
          ],
        },
      },
      {
        solve: {
          title: 'Recovery to the top',
          prompt: 'A column is fed 120 kmol/h at 35 mol% ethanol and makes 45 kmol/h of distillate at 85 mol%. What percent of the ethanol fed leaves at the top?',
          answer: 91.07,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Ethanol in: 120 × 0.35 = 42 kmol/h. Ethanol out the top: 45 × 0.85 = 38.25.',
            'Recovery = 38.25 / 42.',
          ],
          solution: 'In: 120 × 0.35 = 42 kmol/h. Top: 45 × 0.85 = 38.25 kmol/h. Recovery = 38.25 / 42 = 0.911, or 91.1%. The other 3.75 kmol/h is in the 75 kmol/h of bottoms, so x_B = 5.0%.',
          after: 'Good. Recovery and purity are both specs, and pushing one usually costs the other.',
        },
      },
      {
        say: 'With the balance trusted, run down the usual suspects. Each leaves its own fingerprints on the screens.',
        board: {
          title: 'What goes wrong in columns',
          lines: [
            'Flooding: too much vapor; ΔP soars, liquid backs up',
            'Weeping: too little vapor; liquid rains through holes',
            'Foaming: froth carries liquid up; ΔP jumpy',
            'Feed on the wrong tray, or fed too cold',
            'Too little reflux for the purity asked',
          ],
        },
      },
      { say: 'The pressure drop across the trays is your best clue. High and climbing points to flooding or foaming; very low points to weeping or low boil-up.' },
      {
        check: {
          ask: 'The pressure drop is normal and steady. The reflux flow is 20% below its usual value because a control valve sticks. What explains the off-spec top?',
          replies: ['Flooding', 'Too little reflux, so too few effective stages', 'Weeping on every tray'],
          right: 1,
          why: 'Less reflux at the same distillate rate weakens the separation, as you saw in Lesson 7. Normal pressure drop rules out flooding and weeping. Free the valve, then restore reflux.',
        },
      },
      { say: 'Lab samples confirm the screens. Trust the online analyzer, but send a grab sample to the lab whenever the numbers surprise you.' },
      {
        solve: {
          title: 'The reflux ratio that night',
          prompt: 'The column normally runs at a reflux ratio of 2.4. The sticking valve cut the reflux flow by 20% while the distillate flow stayed the same. What was the reflux ratio overnight?',
          answer: 1.92,
          tolerance: 0.01,
          hints: [
            'R = reflux flow / distillate flow. Only the top of that fraction changed.',
            '2.4 × 0.80.',
          ],
          solution: 'R = L / D. L fell to 0.80 of its value with D unchanged, so R = 2.4 × 0.80 = 1.92. Closer to the minimum reflux, so more stages were needed than the column has.',
          after: 'Right. That is the whole story of the night, in one number.',
        },
      },
      { say: 'Before anyone touches the column, ask if it is a change. Under OSHA’s Process Safety Management standard, covered plants manage changes in writing.' },
      {
        say: 'Ethanol is flammable. A process holding 10,000 pounds or more is usually covered, as this one is. Here is where the line falls.',
        board: {
          title: 'Management of change (MOC)',
          lines: [
            'A like-for-like repair: freeing the valve as it was',
            'A change: new limits, new equipment, new chemicals',
            'A change needs a hazard review and approval first',
            'Then: update procedures, drawings and training',
          ],
        },
      },
      { say: 'Putting the reflux back to its normal setpoint is inside the written operating limits, so the operators may do it. Raising a limit would need an MOC.' },
      {
        check: {
          ask: 'You want to run the reboiler 15% above its written maximum to push the purity. What must happen first?',
          replies: ['Do it at night when it is quiet', 'A management of change review, with the hazards checked and approval given', 'Ask an operator to try it for an hour'],
          right: 1,
          why: 'Running beyond written limits is a change. It must be reviewed for hazards, such as overpressure or flooding, and approved before anyone does it.',
        },
      },
      { say: 'For a lasting fix, engineers test ideas in a process simulator such as Aspen Plus, Aspen HYSYS or the free DWSIM, matched to the plant’s own data.' },
      { say: 'The handoff to the next shift is short and plain: what was wrong, what was done, what to watch, and who to call. Shifts change; problems do not.' },
      {
        code: {
          title: 'Shift handoff note',
          kind: 'write',
          prompt: 'Write a shift handoff (60 to 140 words) for the off-spec column: the reflux valve stuck, reflux fell 20%, the top product fell to 80 mol% against an 85 mol% spec, the valve was freed and reflux restored. Say what to watch and who to call.',
          starter: 'Column was bad. Fixed it.',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'Names the reflux', uses: 'reflux', flags: 'i' },
            { name: 'Names the valve', uses: 'valve', flags: 'i' },
            { name: 'Gives the purity reached', uses: '80' },
            { name: 'Says what to watch', uses: 'watch|monitor|keep an eye', flags: 'i' },
            { name: 'Says who to call', uses: 'call|contact|phone|page', flags: 'i' },
          ],
          hints: [
            'Four parts: what was wrong, what was done, what to watch, who to call.',
            'Use the numbers: reflux down 20%, top product 80 mol% against an 85 mol% spec.',
          ],
          solution: 'Rectifier handoff, day shift.\n\nWhat was wrong: the reflux control valve stuck part-closed overnight, reflux fell about 20%, and the top product dropped to 80 mol% ethanol against an 85 mol% spec.\n\nWhat was done: the valve was freed at 06:40 and reflux returned to its normal setpoint. Top product was back at 84.8 mol% by 08:00 and climbing.\n\nWhat to watch: reflux flow and the top analyzer every hour, and the valve position against its signal. Send a grab sample at noon.\n\nWho to call: if the valve sticks again, call the instrument tech on duty and then me on my cell.',
          review: 'Looks for the four parts: what was wrong, what was done, what to watch and who to call, with the real numbers.',
          after: 'The next shift can act on that without phoning you. That is a good handoff.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you tell flooding from weeping using the column’s pressure drop?',
          look: ['pressure drop', 'vapor', 'high', 'low', 'liquid'],
          model: 'Flooding comes from too much vapor, so the pressure drop is high and rising and liquid backs up. Weeping comes from too little vapor, so the pressure drop is unusually low and liquid drains through the tray holes.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: balance first, then the pressure drop and the reflux, a repair is not a change, and the next shift gets a plain handoff.' },
    ],
    recap: [
      'Check the column’s material balance first. If it does not close, fix the measurement before diagnosing anything.',
      'High, rising pressure drop: flooding or foaming. Very low: weeping or low boil-up. Normal with low reflux: too few effective stages.',
      'A like-for-like repair is not a change; new limits, equipment or chemicals need a management of change review first.',
      'A shift handoff says what was wrong, what was done, what to watch and who to call.',
    ],
    words: [
      { term: 'off-spec', means: 'a product that does not meet its specification' },
      { term: 'DCS', means: 'distributed control system: the computers and screens operators use to run a plant' },
      { term: 'weeping', means: 'liquid leaking down through tray holes because the vapor flow is too low' },
      { term: 'foaming', means: 'froth on the trays that carries liquid upward and spoils separation' },
      { term: 'management of change', means: 'the written review and approval needed before changing a covered process' },
      { term: 'grab sample', means: 'a sample taken by hand and sent to the lab to check an online reading' },
      { term: 'process simulator', means: 'software that models a whole process, such as Aspen Plus, Aspen HYSYS or DWSIM' },
    ],
    homework: {
      deed: 'Simulate a simple column in free software or a spreadsheet',
      how: 'Option A: install DWSIM (free, Windows, Mac and Linux), and follow its tutorial for a shortcut distillation column with an ethanol-water or benzene-toluene feed. Change the reflux ratio three times and record the top purity. Option B: in a spreadsheet, use Lesson 7’s Fenske, Underwood and Gilliland steps and tabulate N for R = 1.1, 1.3 and 1.6 × Rmin. Either way, save a screenshot and three lines on what you saw.',
      link: 'https://dwsim.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'che303-12',
    title: 'On the job: choosing a separation train for a client',
    minutes: 14,
    goals: [
      'Lay out a real separation train for a client’s product',
      'Compare options by energy cost, purity and risk',
      'Write an executive summary a client can act on',
    ],
    steps: [
      {
        say: 'Today you are a consultant. A client ferments corn and wants fuel-grade ethanol. They ask you which separation train to buy.',
        board: {
          title: 'CHE 303 · Lesson 12: A train for a client',
          lines: [
            'Client: a small plant fermenting corn to ethanol',
            'Ask: fuel-grade ethanol, with under 1% water',
            'Problem: water and ethanol form an azeotrope',
            'Your job: choose the train and say why',
          ],
        },
      },
      { say: 'The beer leaving the fermenters is roughly 12 to 15 percent ethanol by volume, with grain solids and a great deal of water. That sets the first step.' },
      {
        say: 'Recall Lesson 4: remove what fouls early, do the big easy splits first, and leave the hardest for last. Here is the usual train.',
        board: {
          title: 'The usual train',
          lines: [
            '1. Beer column: strips ethanol away from water and solids',
            '2. Rectifier: up to about 95% by volume, near the azeotrope',
            '3. Dehydration: removes the last water',
            'Stillage from the beer column’s bottom goes to animal feed',
          ],
        },
      },
      { say: 'The beer column takes the solids out first, before any fine trays could clog. That is the Lesson 4 rule in a real plant.' },
      {
        check: {
          ask: 'Why can the rectifier not take ethanol all the way to 99.5%?',
          replies: ['It would need too much steel', 'Ethanol and water form an azeotrope near 95.6% by weight', 'The column would flood'],
          right: 1,
          why: 'At the azeotrope the vapor and liquid have the same makeup, so another tray does nothing. Something other than plain distillation must take the last water.',
        },
      },
      {
        say: 'There are three proven ways past the azeotrope.',
        board: {
          title: 'Three ways past the azeotrope',
          lines: [
            'Molecular sieves: zeolite beads adsorb the water',
            'Azeotropic distillation: add an entrainer, more columns',
            'Membranes (pervaporation): water passes through a film',
            'Most U.S. fuel ethanol plants use molecular sieves',
          ],
        },
      },
      { say: 'Sieves are beds of 3A zeolite. Its pores are about three angstroms wide: water gets in, ethanol is too big. One bed works while another regenerates.' },
      {
        solve: {
          title: 'Water removed by the sieves',
          prompt: 'The sieves take 1,000 kg/h of 95.0 wt% ethanol and make 99.5 wt% ethanol. Assume no ethanol is lost. How many kg/h of water do they remove?',
          answer: 45.23,
          tolerance: 0.2,
          unit: 'kg/h',
          hints: [
            'Ethanol in = 950 kg/h, and it all leaves in the product at 99.5%. So the product is 950 / 0.995.',
            'Product = 954.8 kg/h. Water removed = 1,000 − 954.8.',
          ],
          solution: 'Ethanol: 950 kg/h. Product = 950 / 0.995 = 954.8 kg/h, of which water is 4.8. Water in was 50, so the sieves remove 50 − 4.8 = 45.2 kg/h.',
          after: 'Right. Notice it is the ethanol, the thing that passes through untouched, that ties the balance together.',
        },
      },
      { say: 'The water is a small stream but the hardest to remove. The last step in a train is often small in flow and large in difficulty.' },
      { say: 'Now the money. Steam is usually the biggest running cost. Compare options on yearly energy first, then on price, proven use and risk.' },
      {
        say: 'Here is how to put a yearly figure on a column’s steam.',
        board: {
          title: 'Energy cost, worked',
          lines: [
            'Reboiler duty: 2.0 MW, running 8,000 hours a year',
            'Energy: 2.0 MW × 8,000 h × 3.6 GJ/MWh = 57,600 GJ',
            'Steam at $8 per GJ: about $461,000 a year',
            'Save 10% of the steam: about $46,000 a year',
          ],
        },
      },
      {
        solve: {
          title: 'A yearly steam bill',
          prompt: 'An option needs 1.5 MW of steam heat for 8,000 hours a year. Steam costs $9 per GJ, and 1 MWh is 3.6 GJ. What is the yearly steam bill, in dollars?',
          answer: 388800,
          tolerance: 500,
          unit: 'dollars',
          hints: [
            'Energy = 1.5 × 8,000 × 3.6 GJ.',
            '43,200 GJ × $9.',
          ],
          solution: '1.5 MW × 8,000 h = 12,000 MWh. × 3.6 = 43,200 GJ. × $9 = $388,800 a year.',
          after: 'Good. Over ten years that is close to four million dollars, which is why heat integration pays.',
        },
      },
      { say: 'Weigh more than cost: the purity reached, how proven the technology is, what can go wrong, what operators can run, and the hazards of ethanol vapor.' },
      {
        check: {
          ask: 'Option A is cheaper to run but has never run at this scale. Option B costs 8% more a year and runs at dozens of plants. What should your memo do?',
          replies: ['Recommend A and leave out the scale risk', 'Show both, state the scale risk plainly, and recommend with reasons', 'Refuse to recommend either'],
          right: 1,
          why: 'A client pays for judgment, not a hidden gamble. Lay out cost and risk honestly and say which you would choose and why.',
        },
      },
      { say: 'Your memo opens with an executive summary: the recommendation, the main reason, the cost, the main risk and the next step, in one short paragraph.' },
      {
        code: {
          title: 'Executive summary',
          kind: 'write',
          prompt: 'Write an executive summary (70 to 150 words) recommending a train to the client: beer column, rectifier and molecular sieves. Give at least one dollar figure and name one risk.',
          starter: 'We looked at a lot of options and there are pros and cons to each of them.',
          tests: [
            { name: '70 to 150 words', words: [70, 150] },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Names the molecular sieves', uses: 'sieve', flags: 'i' },
            { name: 'Mentions the azeotrope', uses: 'azeotrope', flags: 'i' },
            { name: 'Gives a dollar figure', uses: '\\$\\s?[0-9]' },
            { name: 'Names a risk', uses: 'risk', flags: 'i' },
          ],
          hints: [
            'Open with “We recommend …” and the three steps.',
            'Then the reason (the azeotrope, proven at many plants), one cost, one risk, and the next step.',
          ],
          solution: 'We recommend a three-step train: a beer column to strip ethanol from the fermented mash and its solids, a rectifier to about 95% ethanol, and molecular sieves to remove the last water. Ethanol and water form an azeotrope near 95.6% by weight, so plain distillation cannot reach fuel grade, and sieves are the proven way past it at most U.S. fuel plants. The rectifier’s steam is the largest running cost, about $460,000 a year at today’s prices. The main risk is fouling in the beer column, which we will manage with cleaning access in the design. Next step: a two-week study to firm up the energy figures.',
          review: 'Looks for the recommendation first, the reason, a real cost, an honest risk and a next step.',
          after: 'A client can say yes or ask the right question from that. It earns the rest of the memo a reading.',
        },
      },
      {
        note: {
          prompt: 'Write the three steps of a fuel-ethanol train and what each one removes.',
          example: 'Beer column: most of the water and all the solids. Rectifier: water up to near the azeotrope. Molecular sieves: the last water.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: lay out the train from the property differences, price the energy, name the risks honestly, and put the recommendation first.' },
    ],
    recap: [
      'A fuel-ethanol train: beer column (water and solids), rectifier (to near the azeotrope), molecular sieves (the last water).',
      'An azeotrope stops plain distillation; sieves, an entrainer or a membrane gets past it.',
      'Price options on yearly energy (MW × hours × 3.6 GJ/MWh × $/GJ), then on cost, proven use and risk.',
      'An executive summary gives the recommendation, the reason, the cost, the risk and the next step.',
    ],
    words: [
      { term: 'beer column', means: 'the first column in an ethanol plant, stripping ethanol out of the fermented mash' },
      { term: 'rectifier', means: 'a column that concentrates a product up toward the top purity it can reach' },
      { term: 'molecular sieve', means: 'zeolite beads whose pores let small molecules like water in and keep larger ones out' },
      { term: 'entrainer', means: 'an added chemical that changes volatilities so an azeotrope can be broken' },
      { term: 'pervaporation', means: 'separation through a membrane in which one component passes and leaves as vapor' },
      { term: 'executive summary', means: 'the short opening paragraph of a report that gives the decision and why' },
    ],
    homework: {
      deed: 'Write a one-page recommendation for a separation you choose',
      how: '1. Pick one real separation: water softening, decaf coffee, desalting seawater, or fuel ethanol. 2. Read a reliable page or two on how it is done (a university, government or trade-association source). 3. Write one page: an executive summary, the steps of the train and what each removes, one cost or energy figure with its source, and one risk. 4. Save it as a document.',
    },
  },
  // ═════════════════════════════════════════════════════ Unit 4 · Your Project

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'che303-13',
    title: 'Project, step 1: plan the heat-loss study',
    minutes: 13,
    goals: [
      'Set out a testable question about how a cup of water loses heat',
      'Predict a cooling curve from Newton’s law of cooling',
      'Write a safe plan a friend could repeat from your page',
    ],
    steps: [
      {
        say: 'For the last four lessons you carry out one real study and keep it. We call it Keep It Warm: how fast does a mug lose heat, and how can you slow it?',
        board: {
          title: 'CHE 303 · Lesson 13: Plan your project',
          lines: [
            'The question: how fast does a mug lose heat, and why?',
            'The method: temperature against time, with and without a lid',
            'The model: Newton’s law of cooling, giving h A',
            'Four sittings: plan, do, check and improve, show',
          ],
        },
      },
      { say: 'This is the same work an engineer does on a tank, a pipe or a reactor jacket: measure how it cools, fit a model, and find the biggest loss.' },
      {
        say: 'All the heat paths, convection, radiation and evaporation, are lumped into one number, h A, the heat lost per degree above the room.',
        board: {
          title: 'Newton’s law of cooling',
          lines: [
            'Heat lost: Q = h A (T − T_room)',
            'm cp dT/dt = −h A (T − T_room)',
            'Solution: T − T_room = (T₀ − T_room) e^(−t/τ)',
            'Time constant: τ = m cp / (h A)',
            'ln(T − T_room) against t is a straight line, slope −1/τ',
          ],
        },
      },
      { say: 'So you never need h or A alone. You measure the temperature over time, plot the log of the gap, and the slope hands you h A.' },
      {
        solve: {
          title: 'Predict the curve',
          prompt: 'A mug holds 250 g of water (cp 4,180 J/(kg·K)) at 55 °C in a 20 °C room, and h A = 1.0 W/K. What temperature does the water reach after 20 minutes?',
          answer: 31.1,
          tolerance: 0.2,
          unit: '°C',
          hints: [
            'm cp = 0.25 × 4,180 = 1,045 J/K, so τ = 1,045 / 1.0 = 1,045 s.',
            'T = 20 + 35 × e^(−1,200 / 1,045) = 20 + 35 × 0.317.',
          ],
          solution: 'τ = m cp / (hA) = 1,045 s. After 1,200 s: T − 20 = 35 × e^(−1.148) = 35 × 0.317 = 11.1 K. T = 31.1 °C.',
          after: 'Write that down as your prediction. In two lessons you will see how close a real mug comes.',
        },
      },
      {
        say: 'A fair test changes one thing and holds everything else still. Write the list before you pour any water.',
        board: {
          title: 'Variables',
          lines: [
            'Change: lid or no lid (later, a wrap of towel)',
            'Keep the same: the mug, 250 g of water, the start temperature',
            'Keep the same: the room, away from drafts and sun',
            'Measure: water temperature every 2 minutes for 30',
            'Repeat: at least two runs of each',
          ],
        },
      },
      { say: 'Weigh the water on a kitchen scale, or use a measuring cup: 250 mL of water is about 250 g. Write the room temperature at the start and end.' },
      {
        check: {
          ask: 'Why must the start temperature and the amount of water be the same in every run?',
          replies: ['They are not needed', 'So any difference comes from the lid, not the setup', 'To make the numbers round'],
          right: 1,
          why: 'If two things change at once, you cannot tell which one caused the difference. Hold everything still but the lid.',
        },
      },
      {
        say: 'Safety first. Hot water scalds, and these rules are not optional.',
        board: {
          title: 'Safety rules',
          lines: [
            'Start no hotter than about 55 °C; it can still scald',
            'Mix hot tap or kettle water with cold, then measure',
            'A mug with a handle, on a stable table, away from edges',
            'Keep children and pets away; wipe spills at once',
            'A food thermometer only; never a glass mercury one',
          ],
        },
      },
      {
        check: {
          ask: 'Your thermometer reads 70 °C after you pour. What do you do?',
          replies: ['Start anyway; hotter is better data', 'Add cold water or wait until it reads 55 °C, then start the clock', 'Hold the mug in your hands to cool it'],
          right: 1,
          why: 'Start every run at the same safe temperature. Waiting or mixing gets you there, and the clock begins only when you read 55 °C.',
        },
      },
      { say: 'Count the work. Two runs bare and two with a lid, 30 minutes each. Run two mugs side by side and it takes about an hour in all.' },
      {
        say: 'Make your data table before you start, so every reading lands in the same place.',
        board: {
          title: 'Data table',
          lines: [
            'Run | lid? | t (min) | T (°C) | T − T_room | ln(T − T_room)',
            'Readings at 0, 2, 4 … 30 minutes',
            'Note the room temperature, start and end',
            'Notes column: a draft, a stir, a late reading',
          ],
        },
      },
      { say: 'A good plan is one a friend could follow without asking you a thing. If they would have to guess, the plan is not finished.' },
      { say: 'Use a kitchen food thermometer, digital if you can. Check it reads quickly: it should settle within about ten seconds in the water.' },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write your plan in 70 to 170 words: the question, what you will change, what you will keep the same, what you will measure and with what, how many runs, and one safety rule.',
          starter: 'I will see how fast my coffee gets cold.',
          tests: [
            { name: '70 to 170 words', words: [70, 170] },
            { name: 'Names the mug or cup', uses: 'mug|cup', flags: 'i' },
            { name: 'Says the lid is what changes', uses: 'lid', flags: 'i' },
            { name: 'Says what stays the same', uses: 'same|constant|keep', flags: 'i' },
            { name: 'Names a thermometer', uses: 'thermometer', flags: 'i' },
            { name: 'Names a timer or clock', uses: 'timer|stopwatch|clock|phone', flags: 'i' },
            { name: 'Says how many runs', uses: 'two runs|2 runs|twice|repeat|four runs|4 runs', flags: 'i' },
            { name: 'Gives a safety rule', uses: 'safe|scald|55|careful|children', flags: 'i' },
          ],
          hints: [
            'Start with the question, then the one thing you change: the lid.',
            'Then what stays the same, how you measure and how often, how many runs, and one safety rule.',
          ],
          solution: 'I want to know how fast a mug of water loses heat, and how much a lid slows it. I will change only the lid. I will keep the same mug, 250 g of water, a start of 55 °C and the same spot in the room, away from drafts. I will read the water with a kitchen food thermometer every 2 minutes for 30 minutes, timing with my phone, and note the room temperature. I will do two runs with no lid and two runs with a lid. For safety, the water will start no hotter than 55 °C, the mug will sit on a stable table, and children will be kept away.',
          review: 'Looks for one clear question, one thing changed, the controls named, how and how often it is measured, the repeats, and a safety rule.',
          after: 'A friend could repeat that. That is the test of a good plan.',
        },
      },
      {
        note: {
          prompt: 'Write your prediction: how much will a lid slow the cooling, and why?',
          example: 'I think the lid will cut the heat loss by about a third, because it stops steam carrying heat away from the surface.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: one question, one change, everything else the same, a prediction from the model, and safety rules you will actually follow.' },
    ],
    recap: [
      'Newton’s law of cooling: T − T_room = (T₀ − T_room) e^(−t/τ), with τ = m cp / (h A).',
      'Plot ln(T − T_room) against time: a straight line whose slope is −1/τ gives you h A.',
      'Change only the lid; keep the mug, the water, the start temperature and the spot the same; repeat each run.',
      'Start no hotter than about 55 °C, on a stable table, with children and pets away.',
    ],
    words: [
      { term: 'Newton’s law of cooling', means: 'heat loss proportional to the temperature gap with the surroundings' },
      { term: 'time constant', means: 'τ = m cp / (hA): the time for the gap to fall to about 37% of its start' },
      { term: 'h A', means: 'the heat-loss coefficient times the area: watts lost per kelvin of gap' },
      { term: 'control', means: 'a condition held the same in every run so the comparison is fair' },
      { term: 'prediction', means: 'what you expect to find, written before the test' },
    ],
    homework: {
      deed: 'Write and save your one-page heat-loss study plan',
      how: '1. Find a mug, a lid or saucer to cover it, a kitchen food thermometer, a measuring cup and a phone timer. 2. Write your plan: the question, what changes, what is held the same, how and how often you measure, the runs, and the safety rules. 3. Make the data table with columns for t, T, T − T_room and ln(T − T_room). 4. Write your prediction of the 20-minute temperature from the lesson’s model. 5. Save it as a document or a sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'che303-14',
    title: 'Project, step 2: run the cooling tests and log them',
    minutes: 13,
    goals: [
      'Run each test the same way and record each reading as it is taken',
      'Turn the readings into ln(T − T_room) and find h A from the slope',
      'Note any surprise in the log rather than hide it',
    ],
    steps: [
      {
        say: 'Today you collect the data. The skill is not physics. It is doing the same thing every run and writing it down at once, honestly.',
        board: {
          title: 'CHE 303 · Lesson 14: Run it',
          lines: [
            'Same mug, same 250 g, same start at 55 °C',
            'Read every 2 minutes for 30 minutes',
            'Write each reading the moment you take it',
            'Then: T − T_room, ln of it, and the slope',
          ],
        },
      },
      { say: 'First, rehearse here, where a mistake costs nothing. Esther has left a beaker cooling on the demonstration table.' },
      {
        lab: {
          title: 'A practice cooling run',
          at: 0,
          intro: 'Come over to the demonstration table. A beaker of 250 g of warm water sits there with a thermometer in it, and a clock beside it.',
          steps: [
            {
              do: 'Stir gently, then read the thermometer',
              see: 'It reads 55.0 °C. The room thermometer on the wall reads 20 °C. You start the clock.',
            },
            {
              do: 'Decide where the thermometer tip should sit',
              ask: 'Where should the thermometer’s tip be for every reading?',
              replies: ['In the middle of the water, after a gentle stir', 'Touching the bottom of the glass', 'Just at the surface'],
              right: 0,
              why: 'The water is warmest in the middle and coolest at the surface and walls. A gentle stir and the tip in the middle gives the average, and the same spot every time.',
            },
            {
              do: 'Read it again at 10 minutes',
              see: 'At 10 minutes it reads 40.9 °C. A faint wisp of steam still rises from the open top.',
            },
            {
              do: 'Work out the first slope',
              ask: 'The gap went from 35.0 to 20.9 K in 10 minutes. ln 35 = 3.555 and ln 20.9 = 3.040. What is the slope?',
              replies: ['About −0.052 per minute', 'About −1.4 per minute', 'About −0.52 per minute'],
              right: 0,
              why: '(3.040 − 3.555) / 10 = −0.0515 per minute. Dividing by ten minutes is what people forget; −0.52 is the change over the whole ten.',
            },
          ],
          record: 'In your own words: why read the thermometer in the same spot, after a stir, every time?',
          after: 'That is the whole routine. At home it is the same, in your own mug, run after run.',
        },
      },
      {
        say: 'Now turn the slope into h A. The slope is −1/τ, and τ is m cp / (h A). So h A is m cp times the slope’s size.',
        board: {
          title: 'From slope to h A',
          lines: [
            'Slope = −0.0515 per minute = −0.000858 per second',
            'h A = m cp × 0.000858 = 1,045 × 0.000858',
            'h A = 0.90 W/K for the open beaker',
            'τ = 1,045 / 0.90 = 1,160 s, about 19 minutes',
          ],
        },
      },
      {
        solve: {
          title: 'h A from two readings',
          prompt: 'A mug of 250 g of water (m cp = 1,045 J/K) reads 55.0 °C at the start and 40.9 °C after 10 minutes, in a 20 °C room. What is h A, in W/K?',
          answer: 0.9,
          tolerance: 0.02,
          unit: 'W/K',
          hints: [
            'Slope = [ln(20.9) − ln(35.0)] / 600 s = −0.5155 / 600.',
            'h A = 1,045 × 0.5155 / 600.',
          ],
          solution: 'ln 35.0 = 3.555, ln 20.9 = 3.040. Slope = −0.5155 / 600 s = −0.000859 per second. h A = 1,045 × 0.000859 = 0.90 W/K.',
          after: 'Right. With all sixteen readings, fit a line in a spreadsheet instead of using two points.',
        },
      },
      { say: 'Two points give a slope, but they cannot show whether the line is straight. With 16 readings a spreadsheet’s trendline does far better.' },
      {
        check: {
          ask: 'At minute 12 you were called away and read the thermometer at minute 14 instead. What do you write?',
          replies: ['Write it as minute 12, since that was the plan', 'Write 14 and a note that 12 was missed', 'Throw away the whole run'],
          right: 1,
          why: 'The fit uses the real time. A reading at 14 is a perfectly good point if you write 14. A note keeps the log honest.',
        },
      },
      { say: 'Run your two mugs side by side, one with a lid and one without, so they share the same room and the same drafts.' },
      {
        say: 'A clean log for one run looks like this. The notes column is not decoration; it is where a reviewer looks first.',
        board: {
          title: 'One run, logged',
          lines: [
            'Run 1, open mug, room 20.0 °C, 250 g, started 7:42 p.m.',
            't = 0: 55.0 · t = 2: 51.6 · t = 4: 48.5 · t = 6: 45.7',
            't = 10: 40.9 · t = 20: 32.5 · t = 30: 27.4',
            'Notes: stirred before each reading; no drafts',
          ],
        },
      },
      { say: 'If the readings fall by a steady share of the gap each time, rather than by a steady number of degrees, you are seeing the exponential at work.' },
      {
        say: 'Your spreadsheet does the rest. Set it up once and every run drops into it.',
        board: {
          title: 'The spreadsheet',
          lines: [
            'Columns: t (s), T, gap = T − T_room, =LN(gap)',
            'Chart ln(gap) against t, with a linear trendline',
            '=SLOPE(ln column, t column) gives the slope',
            'h A = −slope × m cp; τ = −1 / slope',
          ],
        },
      },
      { say: 'Watch for one thing: the first minute often falls faster, because the cold mug itself is soaking up heat. Note it, and fit from minute 2 on.' },
      {
        check: {
          ask: 'One run’s ln(gap) line is straight, except the last reading sits well above it. A window was opened at minute 28. What do you do?',
          replies: ['Delete it without a word', 'Keep it in the log, note the window, and leave it out of the fit with that reason', 'Average it with the reading before'],
          right: 1,
          why: 'You may leave a point out of a fit only with a reason you can state. The reading stays in the log, with the note, so anyone can check your choice.',
        },
      },
      { say: 'Keep your raw readings exactly as taken. Every calculation goes in new columns beside them, so a mistake in a formula never destroys the data.' },
      { say: 'Take a photo of the setup: the mugs, the thermometer, the lid. You will use it when you show the project.' },
      {
        explain: {
          ask: 'In your own words: how do the readings of temperature against time give you h A?',
          look: ['ln', 'straight line', 'slope', 'm cp', 'room'],
          model: 'I take the gap between the water and the room, plot its natural log against time, and fit a straight line. Its slope is minus one over τ, so h A is m cp times the size of the slope.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: the same routine every run, each reading written at once, raw data kept untouched, and the slope of the log turned into h A.' },
    ],
    recap: [
      'Stir gently and read in the middle of the water at the same times every run; write each reading at once.',
      'Plot ln(T − T_room) against time; h A = −slope × m cp, and τ = −1 / slope.',
      'Keep the raw readings untouched and put calculations in new columns beside them.',
      'Leave a point out of a fit only with a stated reason, and keep it in the log.',
    ],
    words: [
      { term: 'raw data', means: 'readings exactly as taken, before any calculation' },
      { term: 'trendline', means: 'a straight line fitted through points on a chart' },
      { term: 'slope', means: 'how much the line rises or falls for each unit along' },
      { term: 'outlier', means: 'a point far from the rest, kept in the log and only left out of a fit for a stated reason' },
      { term: 'side by side', means: 'running two tests at once so they share the same conditions' },
    ],
    homework: {
      deed: 'Run four cooling tests and log every reading',
      how: '1. Follow your plan: 250 g of water at 55 °C in each mug, one with a lid and one without, side by side. 2. Read each mug every 2 minutes for 30 minutes and write the readings at once. 3. Repeat for a second pair of runs. 4. In a spreadsheet, add the gap and ln(gap) columns, chart them, and use =SLOPE to get h A for each run. 5. Save the sheet and a photo of the setup.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'che303-15',
    title: 'Project, step 3: check the results and improve them',
    minutes: 13,
    goals: [
      'Check your thermometer and your fit before you trust the numbers',
      'Compare the lidded and open mugs and explain the gap with transport ideas',
      'Make one improvement and measure what it gains',
    ],
    steps: [
      {
        say: 'You have your numbers. Today you check them as a reviewer would, then use what you found to make the mug better.',
        board: {
          title: 'CHE 303 · Lesson 15: Check and improve',
          lines: [
            'Is the thermometer right? Check it in ice water',
            'Is the line straight? Look at the misses',
            'Do repeats agree? Compare the two runs',
            'What does the lid change, and why?',
          ],
        },
      },
      { say: 'First the thermometer. A glass of ice and water, well stirred, sits at 0 °C. If yours reads 1.0 °C there, it reads one degree high everywhere nearby.' },
      { say: 'For this project, a fixed offset barely matters: you use the gap to the room, read with the same thermometer. Still, write the check down.' },
      {
        check: {
          ask: 'Your thermometer reads 1.0 °C in stirred ice water. You use it for both the water and the room. What happens to your h A?',
          replies: ['It is off by about 1 W/K', 'It is nearly unchanged, since the offset cancels in the gap', 'It doubles'],
          right: 1,
          why: 'Both readings are one degree high, so T − T_room is right. That is one reason to measure the room with the same thermometer.',
        },
      },
      {
        say: 'Next the fit. Judge it by the pattern of the misses, not only by R². Then see whether repeats agree.',
        board: {
          title: 'Is it a good fit?',
          lines: [
            'Points scatter above and below the line: good',
            'Points bow in a curve: the model is missing something',
            'Two repeat runs within about 10% of each other: good',
            'Far apart? Look for a draft, a stir or a late reading',
          ],
        },
      },
      {
        say: 'Here is a typical result from this study.',
        board: {
          title: 'A typical result',
          lines: [
            'Open mug: h A = 0.90 and 0.86 W/K (repeat within 5%)',
            'Lidded mug: h A = 0.50 and 0.52 W/K',
            'The lid cut h A by about 44%',
            'Why so much? Evaporation from the open surface',
          ],
        },
      },
      {
        solve: {
          title: 'How much did the lid save?',
          prompt: 'An open mug has h A = 0.90 W/K. With a lid, h A = 0.50 W/K. By what percent did the lid cut h A?',
          answer: 44.4,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Percent cut = (open − lidded) / open × 100.',
            '(0.90 − 0.50) / 0.90 × 100.',
          ],
          solution: '(0.90 − 0.50) / 0.90 = 0.444, so the lid cut h A by 44.4%.',
          after: 'Right. Nearly half of the heat loss went through that one open surface.',
        },
      },
      { say: 'This is where the course comes home. An open mug loses heat by convection and radiation, but also by evaporation: a mass-transfer loss.' },
      { say: 'Every gram of water that evaporates carries away about 2.4 kilojoules. The lid traps a humid layer above the water, so far less evaporates.' },
      {
        check: {
          ask: 'Which transport idea from Lesson 2 explains why a fan blowing over an open mug cools it much faster?',
          replies: ['Fourier’s law in the mug wall', 'A thinner film above the water, so faster evaporation and convection', 'The log-mean temperature difference'],
          right: 1,
          why: 'Moving air thins the still film over the surface, raising both h and the mass-transfer coefficient. More water evaporates and more heat leaves with it.',
        },
      },
      {
        solve: {
          title: 'Minutes to cool, with the lid',
          prompt: 'With the lid, h A = 0.50 W/K and m cp = 1,045 J/K. How many minutes does the water take to cool from 55 °C to 40 °C in a 20 °C room?',
          answer: 19.5,
          tolerance: 0.2,
          unit: 'minutes',
          hints: [
            'τ = 1,045 / 0.50 = 2,090 s. The gap falls from 35 to 20 K.',
            't = τ × ln(35 / 20) = 2,090 × 0.560 s. Then divide by 60.',
          ],
          solution: 'τ = 2,090 s. t = 2,090 × ln(35/20) = 2,090 × 0.5596 = 1,170 s = 19.5 minutes. The open mug, at h A = 0.90, takes only about 10.8 minutes.',
          after: 'Good. Nearly twice as long above 40 °C, from one saucer.',
        },
      },
      {
        say: 'Now make one improvement and test it. Change one thing at a time, so you know what earned the gain.',
        board: {
          title: 'Improvements to test',
          lines: [
            'Lid plus a towel wrapped round the sides',
            'A double-walled or insulated cup, with its lid',
            'A smaller open surface: a narrower mug',
            'Change one thing; run it twice; compare h A',
          ],
        },
      },
      { say: 'Use the same mug if you can, so the wall, the shape and the open area stay the same, and only the wrap or the cup is new.' },
      { say: 'Predict before you test. The lid stopped evaporation; a wrap adds conduction resistance on the sides, as insulation did on the wall in Lesson 1.' },
      { say: 'Be honest about limits. Home thermometers drift, rooms change, and two runs is a small sample. Say so, and say what more data would settle.' },
      {
        note: {
          prompt: 'Write the improvement you will test next and what you predict it will do to h A.',
          example: 'A towel wrapped round the lidded mug. I predict h A falls from 0.50 to about 0.35 W/K, because the sides lose less heat.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: check the thermometer, read the misses, compare repeats, explain the result with transport, and test one improvement at a time.' },
    ],
    recap: [
      'Check the thermometer in stirred ice water; an offset cancels when the same one reads the room.',
      'A good fit scatters evenly about the line, and repeat runs agree within about 10%.',
      'An open mug loses a large share of its heat by evaporation; a lid traps humid air and cuts h A sharply.',
      'Improve one thing at a time, predict first, and state the limits of what you measured.',
    ],
    words: [
      { term: 'calibration', means: 'checking an instrument against a known value, such as ice water at 0 °C' },
      { term: 'offset', means: 'a fixed error that makes every reading too high or too low by the same amount' },
      { term: 'repeatability', means: 'how closely repeat runs of the same test agree' },
      { term: 'evaporative cooling', means: 'heat carried off by liquid turning to vapor at a surface' },
      { term: 'latent heat', means: 'the heat taken up when a liquid evaporates, about 2.4 kJ per gram for water near room temperature' },
    ],
    homework: {
      deed: 'Check your data, then test one improvement and log it',
      how: '1. Check your thermometer in a glass of ice and water, well stirred, and write what it reads. 2. Look at each run’s chart: are the misses scattered or curved? Do the repeats agree within about 10%? 3. Test one improvement (a lid plus a towel wrap, or a different mug), two runs, the same way as before. 4. Add its h A and the percent change to your sheet, with one line on why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'che303-16',
    title: 'Project, step 4: finish, show and name your work',
    minutes: 13,
    goals: [
      'Write a one-page report of the heat-loss study',
      'Describe the project in a résumé line and a short interview story',
      'Choose what to learn next in transport and separations',
    ],
    steps: [
      {
        say: 'This is the last lesson. You have a plan, data, checks and an improvement. Today you turn them into something you can show.',
        board: {
          title: 'CHE 303 · Lesson 16: Finish and show',
          lines: [
            'A one-page report: question, method, results, limits',
            'One chart: ln(T − T_room) against time, each case',
            'A résumé line and a short interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Here is the shape of the one-page report. It is the same shape engineers use for a test report at work.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question and why it matters',
            'Method: the setup, the controls, the runs',
            'Results: h A for each case, the chart, the percent change',
            'Limits: the thermometer, the sample, the room',
            'Conclusion and next step',
          ],
        },
      },
      { say: 'Put the numbers in a small table: each case, its runs, its h A and its τ. A reader should see the answer before reading a sentence.' },
      { say: 'Add one number a reader can feel. How much heat does an open mug lose in its first half hour?' },
      {
        solve: {
          title: 'Heat lost in half an hour',
          prompt: 'Your open mug of 250 g of water (m cp = 1,045 J/K) cooled from 55.0 °C to 27.4 °C in 30 minutes. How much heat did it lose, in kJ?',
          answer: 28.8,
          tolerance: 0.3,
          unit: 'kJ',
          hints: [
            'Q = m cp × (T start − T end).',
            '1,045 × 27.6 J. Divide by 1,000 for kJ.',
          ],
          solution: 'Q = 1,045 × (55.0 − 27.4) = 1,045 × 27.6 = 28,842 J = 28.8 kJ, an average of 16 W over the 30 minutes.',
          after: 'Right. About the power of a bright LED bulb, leaving one mug.',
        },
      },
      { say: 'Label the chart’s axes with units, and give each case its own line and a legend. A chart without units cannot be checked.' },
      { say: 'State the limits plainly: a home thermometer, two runs a case, one room. Honest limits make a reader trust the rest of the page.' },
      {
        check: {
          ask: 'Which conclusion does your data honestly support?',
          replies: ['Lids always halve heat loss from any container', 'For my mug, a lid cut h A by about 44% over two runs each', 'Evaporation is the only way a mug loses heat'],
          right: 1,
          why: 'A conclusion says what you measured, on what, and how much. Claims about every container, or about the only cause, go beyond your data.',
        },
      },
      {
        say: 'Now name it for a résumé. A good line says what you did, the method, and a number.',
        board: {
          title: 'On a résumé',
          lines: [
            'Measured and modeled heat loss from a drinking mug',
            '(Newton’s law of cooling; 6 timed runs; spreadsheet fit)',
            'Showed a lid cut the heat-loss coefficient by 44%,',
            'tracing the gain to reduced evaporation',
          ],
        },
      },
      { say: 'In an interview, tell it as a short story: the situation, the task, what you did, and the result. Many interviewers call that the STAR method.' },
      {
        check: {
          ask: 'An interviewer asks what went wrong in the project. What is the best answer?',
          replies: ['“Nothing went wrong.”', 'A real problem, such as a fast first minute, and how you handled it', 'Blame the thermometer for everything'],
          right: 1,
          why: 'Interviewers want to see how you handle trouble. A specific problem and your fix, such as fitting from minute 2, shows judgment.',
        },
      },
      {
        code: {
          title: 'Your summary and résumé line',
          kind: 'write',
          prompt: 'Write the conclusion of your report (60 to 140 words): what you found, the numbers, why it happened, one limit, and one next step. End with a one-line résumé entry.',
          starter: 'The lid worked.',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'Names h A or the heat-loss coefficient', uses: 'hA|h A|heat-loss coefficient|heat loss coefficient', flags: 'i' },
            { name: 'Gives a percent', uses: '[0-9]+(\\.[0-9]+)?\\s?%|percent' , flags: 'i' },
            { name: 'Gives a reason', uses: 'evaporat|because', flags: 'i' },
            { name: 'States a limit', uses: 'limit|only|small sample|thermometer', flags: 'i' },
            { name: 'Gives a next step', uses: 'next', flags: 'i' },
          ],
          hints: [
            'Start with the finding and its number: the lid cut h A from 0.90 to 0.50 W/K, about 44%.',
            'Then why (evaporation), one limit (two runs, a home thermometer), the next step, and a résumé line at the end.',
          ],
          solution: 'A lid cut my mug’s heat-loss coefficient, h A, from 0.90 to 0.50 W/K, a 44% drop, and the repeat runs agreed within 5%. The water stayed above 40 °C for 19.5 minutes instead of 10.8. Most of the gain came because the lid stopped evaporation, which carries about 2.4 kJ away with every gram of water. The study is limited to one mug, one room and two runs of each case with a home thermometer. Next, I will test a towel wrap and an insulated cup.\n\nRésumé: Measured and modeled heat loss from a mug (Newton’s law of cooling, 6 runs); showed a lid cut heat loss 44%.',
          review: 'Looks for the finding with numbers, the reason, an honest limit, a next step and a résumé line with a number in it.',
          after: 'That is a finished piece of engineering. Keep it with your other work.',
        },
      },
      { say: 'Where next? A unit operations lab course runs real exchangers and columns. A process design course strings them into a whole plant.' },
      { say: 'Learn a simulator: DWSIM is free; Aspen Plus and HYSYS are what many employers use. And look at AIChE, the chemical engineers’ professional society.' },
      {
        say: 'Further on, the FE Chemical exam from NCEES is the first step toward a professional engineering license in the U.S.',
        board: {
          title: 'What to learn next',
          lines: [
            'A unit operations lab: real exchangers and columns',
            'Process design: whole plants, costs and safety',
            'A simulator: DWSIM (free), Aspen Plus, HYSYS',
            'AIChE student chapter; the FE Chemical exam',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your résumé line for this project and one thing you want to learn next.',
          example: 'Measured and modeled heat loss from a mug; showed a lid cut it 44%. Next: learn DWSIM and model a real column.',
        },
      },
      { pause: PAUSE },
      { say: 'To close: a one-page report, a chart, a résumé line with a number, a story with a problem in it, and a next step. Well done, and thank you.' },
    ],
    recap: [
      'A one-page report gives the question, method, results with a chart, the limits and a conclusion with a next step.',
      'A conclusion claims only what the data shows: what was measured, on what, and by how much.',
      'A résumé line says what you did, the method and a number; an interview story names a problem and your fix.',
      'Next steps: a unit operations lab, process design, a simulator such as DWSIM, AIChE and the FE exam.',
    ],
    words: [
      { term: 'test report', means: 'a short document giving a test’s purpose, method, results, limits and conclusion' },
      { term: 'limitation', means: 'an honest statement of what the study cannot show' },
      { term: 'STAR method', means: 'telling a work story as situation, task, action and result' },
      { term: 'unit operations', means: 'the basic steps of a process, such as heat exchange, distillation and absorption' },
      { term: 'FE exam', means: 'Fundamentals of Engineering: the first exam toward a U.S. professional engineering license' },
    ],
    homework: {
      deed: 'Finish your one-page report, résumé line and interview story',
      how: '1. Write the one-page report: question, method, a results table, one chart of ln(T − T_room) against time for each case, the limits, and the conclusion. 2. Add your résumé line with a number in it. 3. Write a five-sentence STAR story, including one thing that went wrong and how you handled it. 4. Save it as a PDF and add it to your portfolio folder.',
      link: 'https://www.aiche.org/community/students',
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
  {
    ask: 'Water flows inside a tube with h = 500 W/(m²·K) and steam condenses outside with h = 2,000. With a fouling resistance of 0.0005 m²·K/W and a thin wall, what is U?',
    replies: ['About 333 W/(m²·K)', 'About 2,500 W/(m²·K)', 'About 400 W/(m²·K)', 'About 1,250 W/(m²·K)'],
    right: 0,
    why: '1/U = 1/500 + 1/2,000 + 0.0005 = 0.002 + 0.0005 + 0.0005 = 0.003, so U = 333. Resistances add; the coefficients do not.',
  },
  {
    ask: 'An exchanger measured U = 500 W/(m²·K) when clean and 400 today. What fouling resistance has built up?',
    replies: ['0.0001 m²·K/W', '0.0005 m²·K/W', '100 m²·K/W', '0.0025 m²·K/W'],
    right: 1,
    why: 'R_f = 1/U(today) − 1/U(clean) = 0.0025 − 0.0020 = 0.0005 m²·K/W. Subtracting the U values themselves gives a number with no meaning.',
  },
  {
    ask: 'A dilute absorber has an absorption factor A = L/(mG) of 0.7. What does that mean for the design?',
    replies: ['It needs only one stage', 'It is the most economical choice', 'No height of column can remove much more than about 70%', 'It will flood'],
    right: 2,
    why: 'With A below 1 the solvent saturates before the gas is clean, so removal is capped near A. Raise the solvent flow, cool it, or raise the pressure.',
  },
  {
    ask: 'Clean solvent is used to remove 90% of a solute from a dilute gas, and the equilibrium slope m is 2.0. What is the minimum L/G?',
    replies: ['0.9', '2.0', '2.2', '1.8'],
    right: 3,
    why: '(L/G)min = m × the fraction removed = 2.0 × 0.90 = 1.8. A real design runs at about 1.2 to 2 times that.',
  },
  {
    ask: 'A column needs 15 equilibrium stages, and its trays are 75% efficient. About how many real trays does it need?',
    replies: ['20', '11', '15', '26'],
    right: 0,
    why: 'Real trays = stages ÷ efficiency = 15 / 0.75 = 20. Multiplying by the efficiency instead gives 11, which is the usual slip.',
  },
  {
    ask: 'A column’s pressure drop is climbing fast and liquid is backing up above the trays as the boil-up is raised. What is happening?',
    replies: ['Weeping', 'Flooding', 'Too little reflux', 'Normal running'],
    right: 1,
    why: 'Too much vapor holds the liquid up, so it backs up and the pressure drop soars. Weeping shows the opposite: an unusually low pressure drop.',
  },
  {
    ask: 'A counter-current exchanger design has end temperature gaps of 30 K and −4 K. What should you conclude?',
    replies: ['Use 4 K in the log-mean', 'It is fine, since the average gap is positive', 'One end gap is negative, so the design is impossible as drawn', 'Add a fouling allowance'],
    right: 2,
    why: 'A negative gap means the cold stream would have to get hotter than the hot one at that end. Change the targets or the arrangement before sizing anything.',
  },
  {
    ask: 'At a plant covered by OSHA’s Process Safety Management standard, you want to run a reboiler above its written maximum. What comes first?',
    replies: ['Try it briefly and watch closely', 'Ask the night shift to do it', 'Nothing, if the purity improves', 'A management of change review, with hazards checked and approval given'],
    right: 3,
    why: 'Running beyond written limits is a change. It needs a hazard review and approval first, then updated procedures and training.',
  },
  {
    ask: 'A scrubber takes in 400 ppm of ammonia and lets out 8 ppm. What is its removal efficiency?',
    replies: ['50%', '92%', '96%', '98%'],
    right: 3,
    why: '(400 − 8) / 400 = 392 / 400 = 0.98, or 98%. The permit may also want the mass rate leaving, from the gas flow in moles.',
  },
  {
    ask: 'Readings of a cooling mug are plotted as ln(T − T_room) against time and give a straight line with slope −0.001 per second. With m cp = 1,045 J/K, what is h A?',
    replies: ['0.001 W/K', '1,045 W/K', 'About 1.05 W/K', 'About 0.96 W/K'],
    right: 2,
    why: 'The slope is −1/τ and τ = m cp / (h A), so h A = m cp × 0.001 = 1.045 W/K. The time constant is 1,000 seconds.',
  },
];
