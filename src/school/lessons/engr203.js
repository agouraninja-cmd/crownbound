// ENGR 203 — Thermodynamics. Professor Naledi Dlamini, the Flow Lab, in the
// Forge Hall. Four lessons and the final test; the shape is written at the top
// of ./index.js. Conventions throughout: SI units, temperatures in kelvin
// wherever a ratio is taken (K = °C + 273.15, rounded to 273 in the head),
// work by the system is positive, heat into the system is positive. Property
// values are the standard textbook steam and R-134a table values, rounded.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'engr203-1',
    title: 'Energy, heat, work and the first law',
    minutes: 14,
    goals: [
      'Apply the first law to a closed system: ΔU = Q − W',
      'Compute heat with Q = m c ΔT and boundary work with W = P ΔV',
      'Write a steady-flow energy balance for an open system',
    ],
    steps: [
      {
        say: 'Welcome to Thermodynamics: how energy moves and what it can do. A power plant, a refrigerator and a car engine all obey the same two laws.',
        board: {
          title: 'Thermodynamics: energy accounting',
          lines: [
            'Energy is conserved: it moves or changes form',
            'Heat Q and work W: energy crossing a boundary',
            'Internal energy U: energy stored inside',
            'The first law is the bookkeeping',
          ],
        },
      },
      { say: 'First draw a boundary around the thing you study. Inside is the system, outside the surroundings. You choose the line, so choose it well.' },
      { say: 'A closed system has fixed mass, like gas in a sealed piston. An open system lets mass flow through: a turbine, a pump, a nozzle.' },
      { say: 'Heat is energy moving because of a temperature difference. Work is energy moving by a force over a distance. Neither is stored. Both are in transit.' },
      {
        say: 'Here is the first law for a closed system. Heat in raises the energy. Work done by the system lowers it. Keep the signs straight and it is easy.',
        board: {
          title: 'First law, closed system',
          lines: [
            'ΔU = Q − W',
            'Q > 0: heat INTO the system',
            'W > 0: work done BY the system',
            'Example: Q = 500 kJ in, W = 200 kJ out: ΔU = +300 kJ',
          ],
        },
      },
      { say: 'Watch the sign of work. A piston pushing IN on the gas makes W negative. A gas pushing OUT makes W positive.' },
      {
        check: {
          ask: 'A gas loses 50 kJ of heat while 30 kJ of work is done on it by a piston pushing in. What is ΔU?',
          replies: ['−80 kJ', '+20 kJ', '−20 kJ', '+80 kJ'],
          right: 2,
          why: 'Q = −50 kJ (heat out). Work done ON the gas means W = −30 kJ. ΔU = Q − W = −50 − (−30) = −20 kJ. The gas lost more heat than the work gave back.',
        },
      },
      { say: 'Heat raises temperature, with a price set by the material. The specific heat c is the heat needed to warm one kilogram by one kelvin.' },
      {
        say: 'Water is unusually hard to warm: about 4.18 kJ per kilogram per kelvin. Air is about 1.0. Water stores a lot of energy for a small temperature rise.',
        board: {
          title: 'Heating a substance',
          lines: [
            'Q = m c ΔT',
            'Water: c ≈ 4.18 kJ/(kg·K).  Air: cₚ ≈ 1.005',
            'Example: 2 kg water, 20 °C to 80 °C',
            'Q = 2 × 4.18 × 60 = 501.6 kJ',
          ],
        },
      },
      {
        solve: {
          title: 'Heating a tank of water',
          prompt: 'How much heat, in kJ, warms 3 kg of water from 15 °C to 65 °C? Use `Q = m c ΔT` with c = 4.18 kJ/(kg·K).',
          answer: 627,
          tolerance: 2,
          unit: 'kJ',
          hints: [
            'The temperature change is 65 − 15 = 50 K, the same size as 50 °C.',
            'Q = 3 × 4.18 × 50.',
          ],
          solution: 'ΔT = 65 − 15 = 50 K (a change in °C equals a change in K). Q = m c ΔT = 3 × 4.18 × 50 = 627 kJ. A typical home electric kettle delivers about 1.8 kJ per second, so this would take about 6 minutes.',
        },
      },
      {
        lab: {
          title: 'Mixing hot and cold water',
          at: 0,
          intro: 'Come to the demonstration table. Two foam cups, a digital thermometer and a scale. We will use the first law to predict a final temperature.',
          steps: [
            {
              do: 'Weigh 200 g of water at 80 °C and 200 g at 20 °C',
              see: 'The hot cup steams a little. The cold one is room temperature. Both are weighed on the scale, 0.200 kg each.',
            },
            {
              do: 'Pour the hot into the cold and stir',
              ask: 'Same mass of the same stuff. Ignoring losses, what temperature will it settle at?',
              replies: ['50 °C', '60 °C', '100 °C'],
              right: 0,
              why: 'Heat lost by the hot water equals heat gained by the cold: m c (80 − T) = m c (T − 20). Mass and c cancel, so T = 50 °C, the average.',
            },
            {
              do: 'Read the thermometer',
              see: 'It settles at 49 °C. A degree is lost: the foam cup and the thermometer soaked up a little heat, and a little escaped into the air.',
            },
            {
              do: 'Repeat with 100 g hot and 300 g cold',
              ask: 'The same hot water but a bigger cold bath: 100 g at 80 °C into 300 g at 20 °C. Final temperature?',
              replies: ['50 °C', '35 °C', '65 °C'],
              right: 1,
              why: '100 (80 − T) = 300 (T − 20). So 8000 − 100T = 300T − 6000, giving 400T = 14,000 and T = 35 °C. The larger mass moves the result toward its own temperature.',
            },
          ],
          record: 'In your own words: where did the heat the hot water lost go?',
          after: 'Energy is conserved. What the hot water lost, the cold gained, plus a bit to the cup.',
        },
      },
      {
        say: 'Gas can also do work. When a gas expands against a constant pressure, the work is the pressure times the volume change.',
        board: {
          title: 'Boundary work at constant pressure',
          lines: [
            'W = P ΔV   (kPa × m³ = kJ)',
            'P = 200 kPa, V from 0.1 to 0.3 m³',
            'W = 200 × 0.2 = 40 kJ  (by the gas)',
            'Pressure here is absolute, not gauge',
          ],
        },
      },
      { say: 'One more check on units: kPa times cubic meters is kilojoules. Pressure 500 kPa and a volume change of 0.02 m³ is 10 kJ, with no conversion at all.' },
      {
        solve: {
          title: 'Heating a gas in a piston',
          prompt: 'A gas in a piston expands at a constant 150 kPa from 0.2 m³ to 0.6 m³ while taking in 100 kJ of heat. What is its change in internal energy, in kJ?',
          answer: 40,
          unit: 'kJ',
          hints: [
            'First the work: W = P ΔV = 150 × (0.6 − 0.2) kJ.',
            'W = 60 kJ by the gas. Then ΔU = Q − W = 100 − 60.',
          ],
          solution: 'W = P ΔV = 150 kPa × 0.4 m³ = 60 kJ (done by the gas). ΔU = Q − W = 100 − 60 = +40 kJ. Of the 100 kJ of heat, 60 kJ left as work and 40 kJ stayed as stored energy.',
        },
      },
      { say: 'Open systems differ. Flowing fluid carries energy and must also push its way in. We fold both into one property: enthalpy.' },
      {
        say: 'Enthalpy is h = u + P v. For a steady flow, the heat in minus the work out equals the mass flow rate times the enthalpy change.',
        board: {
          title: 'Steady-flow energy balance',
          lines: [
            'h = u + P v   (kJ/kg)',
            'Q̇ − Ẇ = ṁ (h₂ − h₁)   (ignoring speed and height)',
            'Air heater: ṁ = 0.5 kg/s, cₚ = 1.005, ΔT = 30 K',
            'Q̇ = 0.5 × 1.005 × 30 = 15.1 kW',
          ],
        },
      },
      { say: 'A turbine, pump or compressor trades work with the fluid. A nozzle or heater does none. The balance simplifies once you name what the device does.' },
      {
        check: {
          ask: 'Steam flows through an insulated turbine at 2 kg/s. Enthalpy falls from 3200 to 2200 kJ/kg. How much power does it produce?',
          replies: ['2,000 kW', '1,000 kW', '5,400 kW', '500 kW'],
          right: 0,
          why: 'Insulated means Q̇ = 0. Ẇ = ṁ (h₁ − h₂) = 2 × (3200 − 2200) = 2,000 kW. That is about the average use of 1,500 U.S. homes.',
        },
      },
      {
        explain: {
          ask: 'Explain why heat and work are not “stored” in a system, but internal energy is.',
          look: ['boundary', 'transit', 'cross', 'internal', 'energy'],
          model: 'Heat and work are ways energy crosses the boundary. Once inside, the energy is just internal energy. A system holds internal energy, not heat or work.',
        },
      },
      { pause: 'Questions? The first law is simple, but you have to keep your signs and your boundary clear. Ask if the sign convention feels slippery.' },
    ],
    recap: [
      'For a closed system, ΔU = Q − W: heat in is positive and work done by the system is positive.',
      'Heating a substance takes Q = m c ΔT. Water needs about 4.18 kJ per kilogram per kelvin.',
      'Boundary work at constant pressure is W = P ΔV, with absolute pressure.',
      'For steady flow, Q̇ − Ẇ = ṁ Δh, where enthalpy h = u + Pv includes the energy to push the fluid along.',
    ],
    words: [
      { term: 'system', means: 'the part of the world inside the boundary you chose to study' },
      { term: 'internal energy', means: 'energy stored inside a substance by its molecules, U' },
      { term: 'first law', means: 'energy is conserved: ΔU = Q − W for a closed system' },
      { term: 'specific heat', means: 'heat needed to raise 1 kg of a substance by 1 K' },
      { term: 'enthalpy', means: 'u + Pv, the energy a flowing fluid carries' },
    ],
    homework: {
      deed: 'Predict and measure a hot and cold water mix',
      how: 'Use a kitchen scale and a thermometer. Mix, say, 200 g of hot tap water and 400 g of cold. Predict the final temperature with m c ΔT bookkeeping, then stir and measure. Explain the gap, which is usually a degree or two.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'engr203-2',
    title: 'Properties of steam, air and refrigerants',
    minutes: 14,
    goals: [
      'Read a saturated steam table and tell the phase from T and P',
      'Find the enthalpy of a mixture using its quality',
      'Use the ideal gas law for air and a refrigerant table',
    ],
    steps: [
      {
        say: 'To use the first law you need enthalpy and volume. Water and refrigerants have no simple formula, so engineers read tables. Let’s learn to.',
        board: {
          title: 'Properties come from tables',
          lines: [
            'Steam and refrigerants: look them up',
            'Air at ordinary conditions: ideal gas, Pv = RT',
            'Two independent properties fix a pure fluid’s state',
            'Always use ABSOLUTE pressure and kelvin',
          ],
        },
      },
      { say: 'At a given pressure, water boils at one temperature only: the saturation temperature. At 100 kPa it is 99.6 °C, and it falls as the pressure falls.' },
      {
        say: 'This is a piece of the saturated steam table. Subscript f means saturated liquid, g means saturated vapor, and fg is the difference: the latent heat.',
        board: {
          title: 'Saturated water (rounded)',
          lines: [
            'P (kPa)   Tsat °C   hf     hfg     hg   (kJ/kg)',
            '   10       45.8    191.8  2392.1  2583.9',
            '  100       99.6    417.5  2257.5  2675.0',
            ' 1000      179.9    762.5  2014.6  2777.1',
          ],
        },
      },
      { say: 'Notice hfg shrinks as pressure rises. At high pressure liquid and vapor grow more alike, so less heat is needed to turn one into the other.' },
      { say: 'Always use absolute pressure in the tables. A gauge reads pressure above the atmosphere, which is about 101 kPa, so add it to get absolute.' },
      {
        say: 'Compare the actual temperature with Tsat at that pressure. Colder: compressed liquid. Hotter: superheated vapor. Exactly at Tsat: maybe a mix.',
      },
      {
        check: {
          ask: 'Water at 100 kPa has a temperature of 150 °C. Tsat at 100 kPa is 99.6 °C. What phase is it?',
          replies: ['Compressed liquid', 'Saturated mixture', 'Superheated vapor', 'Saturated liquid'],
          right: 2,
          why: 'It is hotter than the boiling temperature for that pressure, so it is all vapor and has been heated past saturation: superheated vapor.',
        },
      },
      {
        say: 'Between saturated liquid and saturated vapor, under the vapor dome, water is part liquid, part vapor. Quality x is the mass fraction that is vapor.',
        board: {
          title: 'Quality of a mixture',
          lines: [
            'x = m_vapor / m_total  (0 to 1)',
            'h = hf + x · hfg',
            'Example: 100 kPa, x = 0.90',
            'h = 417.5 + 0.90 × 2257.5 = 2449 kJ/kg',
          ],
        },
      },
      {
        solve: {
          title: 'Enthalpy of a wet mixture',
          prompt: 'Water at 1000 kPa is a saturated mixture with quality x = 0.5. Using hf = 762.5 and hfg = 2014.6 kJ/kg, what is its enthalpy in kJ/kg?',
          answer: 1769.8,
          tolerance: 1,
          unit: 'kJ/kg',
          hints: [
            'Use h = hf + x · hfg.',
            'x · hfg = 0.5 × 2014.6 = 1007.3. Add hf.',
          ],
          solution: 'h = hf + x hfg = 762.5 + 0.5 × 2014.6 = 762.5 + 1007.3 = 1769.8 kJ/kg. Half the mass is vapor, so it sits halfway between the liquid value 762.5 and the vapor value 2777.1.',
        },
      },
      { say: 'Inside the dome, temperature does not rise as you add heat. All the heat goes into turning liquid to vapor. That is why a boiling pot holds steady.' },
      { say: 'A mixture’s temperature tells you nothing about its quality. Both liquid and vapor sit at Tsat, so you need a second property, like x.' },
      {
        lab: {
          title: 'Boiling under different pressures',
          at: 0,
          intro: 'Come to the demonstration table. A kettle with a thermometer, and a bell jar on a vacuum pump. We will watch Tsat move.',
          steps: [
            {
              do: 'Heat the kettle with the thermometer in it',
              see: 'The temperature climbs steadily at first, then levels at about 100 °C when the water begins to boil, although the burner stays on full.',
            },
            {
              do: 'Think about the plateau',
              ask: 'The burner is still adding heat. Where does that heat go during the plateau?',
              replies: ['Into turning liquid into vapor', 'It is lost to the air', 'Into raising the pressure'],
              right: 0,
              why: 'That is the latent heat, hfg. Each kilogram that boils takes about 2257 kJ at atmospheric pressure while the temperature stays at Tsat.',
            },
            {
              do: 'Warm water at 50 °C goes under the bell jar; start the pump',
              see: 'As the pressure falls, small bubbles appear, then the whole surface bubbles. The water is boiling at 50 °C. A gauge shows the jar at about 12 kPa absolute.',
            },
            {
              do: 'Consider a pressure cooker at about 200 kPa absolute',
              ask: 'The steam table gives Tsat of 120 °C at 200 kPa. What does that mean for the cooking?',
              replies: ['Water boils at 120 °C, hotter than an open pot, so food cooks faster', 'Water boils at 80 °C, so food cooks slower', 'Water cannot boil at all'],
              right: 0,
              why: 'Higher pressure raises Tsat. The food sits in water at 120 °C instead of 100 °C, which is why a pressure cooker is quick. Low pressure does the opposite, at altitude too.',
            },
          ],
          record: 'In your own words: how does pressure change the boiling temperature, and why did the bell jar water boil at 50 °C?',
          after: 'Boiling is not a temperature. It is a temperature at a particular pressure.',
        },
      },
      {
        say: 'Hotter than Tsat, superheated steam has its own table with two inputs. At 1000 kPa and 300 °C the enthalpy is about 3052 kJ/kg.',
        board: {
          title: 'Superheated steam, 1000 kPa',
          lines: [
            'Saturated vapor: 179.9 °C, hg = 2777 kJ/kg',
            'At 300 °C: h ≈ 3052 kJ/kg',
            'Heat to superheat 1 kg from sat. vapor to 300 °C:',
            'q = 3052 − 2777 ≈ 275 kJ/kg',
          ],
        },
      },
      {
        say: 'Air at ordinary conditions is simpler. It behaves as an ideal gas: Pv = RT, with R = 0.287 kJ/(kg·K) for air, P in kPa, and T in kelvin.',
        board: {
          title: 'Ideal gas: air',
          lines: [
            'P v = R T,   R = 0.287 kJ/(kg·K)',
            'Example: 100 kPa, 27 °C = 300 K',
            'v = 0.287 × 300 / 100 = 0.861 m³/kg',
            'Density = 1/v = 1.16 kg/m³',
          ],
        },
      },
      {
        solve: {
          title: 'Specific volume of air',
          prompt: 'Air is at 200 kPa absolute and 27 °C (take 300 K). What is its specific volume v, in m³/kg? Use `P v = R T` with R = 0.287 kJ/(kg·K).',
          answer: 0.4305,
          tolerance: 0.005,
          unit: 'm³/kg',
          hints: [
            'Solve for v: v = R T / P.',
            'v = 0.287 × 300 / 200.',
          ],
          solution: 'v = R T / P = 0.287 × 300 / 200 = 86.1 / 200 = 0.4305 m³/kg. Double the pressure of the 100 kPa example and the volume per kilogram halves.',
        },
      },
      {
        check: {
          ask: 'You heat 1 kg of air at constant pressure by 100 K. With cₚ = 1.005 kJ/(kg·K), how much heat does it take?',
          replies: ['About 71.8 kJ', 'About 287 kJ', 'About 28.7 kJ', 'About 100.5 kJ'],
          right: 3,
          why: 'At constant pressure the heat goes to Δh = cₚ ΔT = 1.005 × 100 = 100.5 kJ. The 71.8 would use cv, the constant-volume value, which applies in a rigid tank.',
        },
      },
      { say: 'For big swings cₚ creeps up, so engineers read an air table of h against T: 300.19 kJ/kg at 300 K, 1046.04 at 1000 K. A gap of 746, not 704.' },
      {
        say: 'Refrigerants like R-134a have their own tables, read just like steam. The difference is the temperatures: they boil far below zero at low pressure.',
        board: {
          title: 'R-134a saturated (rounded)',
          lines: [
            '140 kPa:  Tsat −18.8 °C,  hg = 239.2 kJ/kg',
            '800 kPa:  Tsat +31.3 °C,  hf = 95.5, hg = 267.3',
            'Low pressure: boils cold, absorbs heat',
            'High pressure: condenses warm, gives heat away',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: the steps to find the phase of water from T and P, and what x means.',
          example: 'Look up Tsat at the pressure. If T is below, liquid. If above, vapor. If equal, it is a mix, and x is the vapor fraction by mass.',
        },
      },
      { pause: 'Questions? Tables are slow at first. Between rows we interpolate in a straight line. The NIST website has a free steam table calculator as well.' },
    ],
    recap: [
      'Water boils at the saturation temperature for its pressure: about 99.6 °C at 100 kPa, lower at lower pressure.',
      'Compare T with Tsat: below is compressed liquid, above is superheated vapor. In between, a mixture with quality x.',
      'For a mixture, h = hf + x hfg. Temperature stays at Tsat while heat is added in the dome.',
      'Air is an ideal gas: Pv = RT with R = 0.287 kJ/(kg·K), absolute P and T. Refrigerants are read from tables like steam.',
    ],
    words: [
      { term: 'saturation temperature', means: 'the boiling temperature at a given pressure' },
      { term: 'quality', means: 'the fraction of a mixture’s mass that is vapor, x' },
      { term: 'superheated vapor', means: 'vapor hotter than its saturation temperature' },
      { term: 'latent heat', means: 'heat absorbed in changing phase at constant temperature, hfg' },
      { term: 'ideal gas', means: 'a gas that follows Pv = RT, such as air at ordinary conditions' },
      { term: 'refrigerant', means: 'a fluid used to carry heat in a refrigeration cycle, such as R-134a' },
    ],
    homework: {
      deed: 'Look up a steam table and find three saturation values',
      how: 'Open the NIST Chemistry WebBook fluid properties page, choose water, pick saturation properties and set the units to kJ/kg. At 100 kPa write down Tsat, hf and hg. Check that hg − hf matches hfg ≈ 2257 kJ/kg and that Tsat is about 99.6 °C.',
      link: 'https://webbook.nist.gov/chemistry/fluid/',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'engr203-3',
    title: 'The second law and entropy',
    minutes: 14,
    goals: [
      'State the second law and what it forbids',
      'Find the Carnot limit for an engine or a refrigerator',
      'Compute entropy change and use it to test a process',
    ],
    steps: [
      {
        say: 'The first law allows things nature never does. Coffee never heats itself by cooling the room. The second law explains why: it sets direction.',
        board: {
          title: 'What the second law says',
          lines: [
            'Processes have a direction',
            'Kelvin-Planck: an engine must reject some heat to a cold sink',
            'Clausius: heat will not flow cold to hot by itself',
            'Both say the same thing, in two ways',
          ],
        },
      },
      { say: 'A heat engine takes heat Q_H from a hot source, turns part of it into work W, and must dump the rest Q_L into a cold sink. It cannot dump zero.' },
      { say: 'A reversible process is ideal: no friction, no waste. Real ones are irreversible: friction, mixing, heat flowing across a temperature gap.' },
      {
        say: 'Sadi Carnot found the best any engine can do between two temperatures. It depends only on those temperatures, in kelvin, and not on the fluid.',
        board: {
          title: 'Carnot efficiency',
          lines: [
            'η_max = 1 − T_C / T_H   (kelvin!)',
            'T_H = 600 K, T_C = 300 K',
            'η_max = 1 − 300/600 = 50%',
            'Every real engine is below this',
          ],
        },
      },
      { say: 'Why kelvin? Efficiency depends on a ratio of true temperatures, and zero kelvin is the true bottom of the temperature scale.' },
      {
        check: {
          ask: 'An engine runs between a hot source at 327 °C and a cold sink at 27 °C. What is the Carnot efficiency?',
          replies: ['91.7%', '8.3%', '50%', '10%'],
          right: 2,
          why: 'Use kelvin: 327 °C = 600 K, 27 °C = 300 K. η = 1 − 300/600 = 50%. Using Celsius gives 91.7%, a classic and dangerous mistake.',
        },
      },
      { say: 'Run it backward and you get a refrigerator. Its best COP, heat moved per unit of work, is the cold temperature over the gap: T_C / (T_H − T_C).' },
      {
        say: 'Now entropy, the property that tracks direction. When heat Q enters at a steady temperature T, the entropy of that body changes by Q over T.',
        board: {
          title: 'Entropy',
          lines: [
            'ΔS = Q / T   (heat at constant T, kJ/K)',
            'Hot body losing heat: ΔS negative',
            'Cold body gaining heat: ΔS positive',
            'Universe: ΔS_total ≥ 0, never negative',
          ],
        },
      },
      { say: 'The second law in one line: total entropy only stays the same or grows. Equal means perfectly reversible. Real processes make it grow.' },
      {
        say: 'Example. 1000 kJ of heat flows from an 800 K source to a 300 K sink. The source loses entropy. The sink gains more, because the temperature is lower.',
        board: {
          title: 'Heat flowing hot to cold',
          lines: [
            'ΔS_hot = −1000 / 800 = −1.25 kJ/K',
            'ΔS_cold = +1000 / 300 = +3.33 kJ/K',
            'ΔS_total = +2.08 kJ/K  (positive: allowed)',
            'Flow the other way: −2.08, impossible',
          ],
        },
      },
      {
        solve: {
          title: 'Entropy of a heat flow',
          prompt: 'Heat of 1500 kJ flows from a reservoir at 600 K to one at 300 K. What is the total entropy change of the two reservoirs, in kJ/K?',
          answer: 2.5,
          tolerance: 0.02,
          unit: 'kJ/K',
          hints: [
            'The hot one loses 1500 kJ: ΔS = −1500 / 600. The cold one gains it: ΔS = +1500 / 300.',
            '−2.5 + 5.0.',
          ],
          solution: 'ΔS_hot = −1500/600 = −2.5 kJ/K. ΔS_cold = +1500/300 = +5.0 kJ/K. Total = +2.5 kJ/K. Positive, so the flow is possible, as hot-to-cold flow always is.',
        },
      },
      {
        check: {
          ask: 'A device moves heat from a cold room to a hot one with no work input. Total entropy would fall. What does the second law say?',
          replies: ['Allowed if it is well insulated', 'Allowed if it is very small', 'Impossible, since total entropy would drop', 'Allowed, since energy is conserved'],
          right: 2,
          why: 'A negative total entropy change is what the second law forbids. Energy conservation alone would permit it, which is exactly why we need a second law.',
        },
      },
      {
        say: 'Phase change adds entropy too. Boiling is heat in at constant temperature, so ΔS is hfg over Tsat. Water at 100 kPa has Tsat of 372.8 K.',
        board: {
          title: 'Boiling raises entropy',
          lines: [
            'ΔS = m h_fg / T_sat',
            '1 kg water at 100 kPa: 2257.5 / 372.8',
            'ΔS = 6.06 kJ/K',
            'Vapor molecules have far more ways to be arranged',
          ],
        },
      },
      { say: 'Entropy is sometimes called disorder. Better to think of it as how spread out the energy is. Spread-out energy is hard to turn into work.' },
      {
        lab: {
          title: 'How good can this engine be?',
          at: 2,
          intro: 'Come over to the heat engine. Kofi has it running between a hot plate and a cold one. Let’s find its limit, and what it actually does.',
          steps: [
            {
              do: 'Read the two plates: hot 90 °C, cold 20 °C',
              ask: 'In kelvin the plates are 363 K and 293 K. What is the Carnot limit?',
              replies: ['About 19%', 'About 78%', 'About 70%'],
              right: 0,
              why: 'η = 1 − 293/363 = 0.193, about 19%. Using Celsius, 1 − 20/90, would give 78%, which is wildly wrong. A small temperature gap means a small limit.',
            },
            {
              do: 'Watch the engine run',
              see: 'The little flywheel turns, slowly and steadily. Kofi counts the heat going in: 600 J through the hot plate over a minute, and 36 J of work coming out at the flywheel.',
            },
            {
              do: 'Work out the efficiency: 36 J out of 600 J',
              ask: 'Efficiency is W / Q_H. Where does it land, compared with the 19% limit?',
              replies: ['6%, well under the limit', '19%, right at the limit', '36%, above the limit'],
              right: 0,
              why: 'η = 36/600 = 6%. A third of the limit, as Kofi said. Friction, heat leaking directly from hot plate to cold, and other irreversibilities eat the rest.',
            },
            {
              do: 'Kofi says another group claims 25% from this setup',
              ask: 'Should you believe a 25% efficiency between those two plates?',
              replies: ['Yes, with a better design', 'No, it breaks the second law', 'Yes, if it runs slowly'],
              right: 1,
              why: 'The Carnot limit for 363 K and 293 K is 19%. Nothing can beat it between those temperatures. Someone mis-measured, or the numbers are wrong.',
            },
          ],
          record: 'In your own words: what limits this engine, and what would raise the limit?',
          after: 'Raise the hot side or lower the cold side and the limit grows. That is why turbines run so hot.',
        },
      },
      { say: 'Your car’s engine is far from the Carnot limit. A typical gasoline engine turns only about 20 to 35 percent of the fuel’s energy into useful work.' },
      {
        explain: {
          ask: 'Explain in your own words what entropy and the second law tell you about which processes can happen.',
          look: ['entropy', 'increase', 'direction', 'reversible', 'universe'],
          model: 'The total entropy of everything involved can never decrease. A process is possible only if it keeps total entropy the same or raises it. That is what gives processes a direction.',
        },
      },
      { pause: 'Questions? Entropy is the hardest idea of the course. If it feels slippery, ask for another example of a total entropy check.' },
    ],
    recap: [
      'The second law gives processes a direction: no engine running in a cycle converts all its heat to work, and heat will not flow cold to hot by itself.',
      'The Carnot limit for an engine is 1 − T_C/T_H, in kelvin. No real engine does better, and real ones do worse.',
      'Entropy changes by Q/T for heat at constant temperature. The total entropy of everything involved never decreases.',
      'Use entropy to test a claim: if total ΔS would be negative, the process cannot happen.',
    ],
    words: [
      { term: 'second law', means: 'total entropy never decreases, which gives processes a direction' },
      { term: 'entropy', means: 'a property S that tracks the direction of processes; heat Q entering at temperature T adds Q/T' },
      { term: 'reversible process', means: 'an ideal process with no friction or waste, producing no entropy' },
      { term: 'Carnot efficiency', means: 'the highest possible efficiency between two temperatures, 1 − T_C/T_H' },
      { term: 'heat engine', means: 'a device that takes heat from a hot source and turns part of it into work' },
    ],
    homework: {
      deed: 'Find the Carnot limit for your own air conditioner',
      how: 'For a summer day, say 35 °C outside and 24 °C inside, find the Carnot COP = T_C / (T_H − T_C) in kelvin (about 27). Then find the efficiency rating on a real AC. In the U.S. it is an EER, and EER ÷ 3.412 is its COP. Real units achieve about 3 to 5, a small fraction of the limit.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'engr203-4',
    title: 'Engines, refrigerators and power cycles',
    minutes: 14,
    goals: [
      'Compute thermal efficiency and COP from heat and work',
      'Trace the four steps of a simple steam power cycle',
      'Analyze a refrigeration cycle with property values',
    ],
    steps: [
      {
        say: 'A cycle is a loop that returns to where it started. A machine that keeps running works in a cycle: the fluid goes round and always comes back.',
        board: {
          title: 'Cycles',
          lines: [
            'Back to the start: ΔU = 0 over a full cycle',
            'So W_net = Q_H − Q_L',
            'Engine: heat in, work out, heat rejected',
            'Efficiency: η = W_net / Q_H = 1 − Q_L / Q_H',
          ],
        },
      },
      { say: 'Example. An engine takes 500 kJ from the hot side and makes 150 kJ of work. Then η = 150/500 = 30%, and 350 kJ goes to the cold sink.' },
      {
        check: {
          ask: 'An engine takes in 800 kJ of heat and rejects 600 kJ to the surroundings each cycle. What is its thermal efficiency?',
          replies: ['75%', '25%', '33%', '60%'],
          right: 1,
          why: 'W_net = 800 − 600 = 200 kJ. η = 200/800 = 25%. The 75% is the fraction rejected, the very opposite of the useful part.',
        },
      },
      { say: 'Run it backward and you have a refrigerator or heat pump. Work moves heat from cold to hot. We rate it by COP, which can exceed 1.' },
      {
        say: 'A refrigerator’s job is the cold heat Q_L it removes. A heat pump’s job is the hot heat Q_H it delivers. Both must pay in work.',
        board: {
          title: 'Coefficient of performance',
          lines: [
            'Refrigerator: COP = Q_L / W_in',
            'Heat pump: COP = Q_H / W_in = COP_R + 1',
            'Fridge removes 300 kJ for 100 kJ of work',
            'COP = 3, and 400 kJ goes out into the room',
          ],
        },
      },
      { say: 'The Carnot COP for a heat pump is T_H / (T_H − T_C). The smaller the temperature lift, the better the pump works.' },
      {
        check: {
          ask: 'A heat pump with a COP of 3 uses 2 kW of electricity. How much heat does it deliver to the house?',
          replies: ['2 kW', '3 kW', '1 kW', '6 kW'],
          right: 3,
          why: 'COP = Q_H / W_in, so Q_H = 3 × 2 = 6 kW. Two thirds of it was pulled from outside air. That is why heat pumps beat plain electric heaters, which give 1 kW for 1 kW.',
        },
      },
      {
        lab: {
          title: 'A refrigeration loop on the table',
          at: 0,
          intro: 'Come to the demonstration table. A small refrigeration loop: compressor, two coils, a valve. Priya has put thermometers on each part.',
          steps: [
            {
              do: 'Run the loop and wait two minutes',
              see: 'The compressor hums. One coil frosts over and reads about −10 °C. The other coil, on the far side, feels warm and reads about 45 °C.',
            },
            {
              do: 'Identify the two coils',
              ask: 'Which coil gives heat out to the room?',
              replies: ['The cold, frosted coil', 'The warm coil, the condenser', 'The valve'],
              right: 1,
              why: 'The warm coil is the condenser: hot, compressed vapor condenses there and gives its heat to the room. The frosted one is the evaporator, soaking heat in.',
            },
            {
              do: 'Measure the power: 100 W in, 300 W absorbed',
              ask: 'Electricity in is 100 W and the cold coil absorbs 300 W. How much heat does the warm coil give off?',
              replies: ['300 W', '400 W', '200 W'],
              right: 1,
              why: 'Energy balance on the whole loop: Q_H = Q_L + W = 300 + 100 = 400 W. The work you pay for also ends up as heat.',
            },
            {
              do: 'Think about a fridge door left open',
              ask: 'You run a refrigerator with its door open in a sealed room. What happens to the room’s temperature?',
              replies: ['It drops steadily', 'It rises a little', 'It stays the same'],
              right: 1,
              why: 'The room is the system. The fridge adds its electrical work as heat, with nothing leaving, so the room warms. A refrigerator only moves heat; it never destroys it.',
            },
          ],
          record: 'In your own words: where does the heat from the food go, and how much extra heat comes with it?',
          after: 'Heat out is always heat in plus the work. A kitchen with a fridge is slightly warmer for it.',
        },
      },
      { say: 'Now the power plant. A simple steam cycle has four steps: a pump, a boiler, a turbine and a condenser. We follow one kilogram of water around.' },
      {
        say: 'The pump raises the pressure of the liquid. The boiler makes steam. The turbine lets it expand and makes the work. The condenser makes liquid again.',
        board: {
          title: 'An ideal Rankine cycle (rounded values)',
          lines: [
            '1: sat. liquid, 10 kPa        h₁ = 192 kJ/kg',
            '2: after pump, 5 MPa          h₂ = 197',
            '3: steam, 5 MPa, 400 °C       h₃ = 3196',
            '4: wet steam, ideal turbine   h₄ = 2105',
          ],
        },
      },
      { say: 'The pump work is tiny because liquid water is almost incompressible: v ΔP is about 0.001 × 4990, which is 5 kJ/kg, against a turbine making over 1000.' },
      { say: 'Notice what the pump costs. Pumping liquid is cheap; compressing gas is costly. That is why steam plants do well, and why condensing first matters.' },
      {
        solve: {
          title: 'Efficiency of a steam plant',
          prompt: 'Use h₁ = 192, h₂ = 197, h₃ = 3196 and h₄ = 2105 kJ/kg. Thermal efficiency = net work ÷ heat added in the boiler. Give it as a percent.',
          answer: 36.2,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Turbine work = h₃ − h₄. Pump work = h₂ − h₁. Boiler heat = h₃ − h₂.',
            'Net work = 1091 − 5 = 1086. Heat in = 3196 − 197 = 2999.',
          ],
          solution: 'w_turbine = 3196 − 2105 = 1091. w_pump = 197 − 192 = 5. w_net = 1086 kJ/kg. q_in = h₃ − h₂ = 2999 kJ/kg. η = 1086/2999 = 0.362, about 36%.',
        },
      },
      { say: 'Real plants run hotter and higher in pressure, lower the condenser pressure and reheat. Many reach 40 percent. Combined-cycle gas plants pass 50.' },
      {
        say: 'A refrigerator runs a loop of its own: compressor, condenser, expansion valve, evaporator. These R-134a table values are standard.',
        board: {
          title: 'Refrigeration cycle, R-134a',
          lines: [
            '1: sat. vapor, 140 kPa             h₁ = 239.16 kJ/kg',
            '2: ideal compressor, 800 kPa       h₂ = 275.39',
            '3: sat. liquid, 800 kPa            h₃ = 95.47',
            '4: valve throttles, h₄ = h₃, back to 140 kPa',
          ],
        },
      },
      {
        solve: {
          title: 'COP of a refrigerator',
          prompt: 'Using h₁ = 239.16, h₂ = 275.39 and h₃ = h₄ = 95.47 kJ/kg, find the COP = (heat absorbed in the evaporator) ÷ (compressor work).',
          answer: 3.97,
          tolerance: 0.03,
          hints: [
            'Heat absorbed in the evaporator: q_L = h₁ − h₄. Compressor work: w = h₂ − h₁.',
            'q_L = 239.16 − 95.47 = 143.69. w = 275.39 − 239.16 = 36.23.',
          ],
          solution: 'q_L = h₁ − h₄ = 239.16 − 95.47 = 143.69 kJ/kg. w_in = h₂ − h₁ = 275.39 − 239.16 = 36.23 kJ/kg. COP = 143.69 / 36.23 = 3.97, about four units of cooling per unit of electricity.',
        },
      },
      { say: 'Both cycles obey the first law’s balance around the loop. The second law decides how much work the loop costs, or how little it returns.' },
      {
        explain: {
          ask: 'Explain why no engine can reach 100% efficiency, and what a refrigerator needs that an engine does not.',
          look: ['second law', 'reject', 'heat', 'cold', 'work'],
          model: 'The second law says a cycle must reject some heat to a cold sink, so not all heat becomes work. A refrigerator needs work input to move heat from cold to hot, which does not happen alone.',
        },
      },
      { pause: 'Questions? That is the course. Every power plant, air conditioner and jet engine you meet is a variation on what you just did. Ask about any of them.' },
    ],
    recap: [
      'Over a cycle ΔU = 0, so W_net = Q_H − Q_L. Engine efficiency is η = W_net / Q_H.',
      'Refrigerators and heat pumps use work to move heat. COP_R = Q_L / W_in and COP_HP = Q_H / W_in = COP_R + 1.',
      'A steam power cycle is pump, boiler, turbine, condenser. The pump work is tiny and the turbine makes nearly all the work.',
      'A refrigeration cycle is compressor, condenser, valve and evaporator. Its COP is (h₁ − h₄)/(h₂ − h₁).',
    ],
    words: [
      { term: 'thermal efficiency', means: 'net work out divided by heat put in, W_net / Q_H' },
      { term: 'COP', means: 'coefficient of performance: desired heat moved per unit of work paid' },
      { term: 'Rankine cycle', means: 'the basic steam power cycle: pump, boiler, turbine, condenser' },
      { term: 'condenser', means: 'a heat exchanger where vapor gives up heat and becomes liquid' },
      { term: 'evaporator', means: 'a heat exchanger where liquid absorbs heat and becomes vapor' },
      { term: 'throttling valve', means: 'a restriction that drops a fluid’s pressure with no work and no change in enthalpy' },
    ],
    homework: {
      deed: 'Turn a refrigerator’s energy label into average watts',
      how: 'Find the U.S. EnergyGuide label on a refrigerator or an appliance (or look up its model online). Take its kWh per year, multiply by 1000 and divide by 8760 hours. For 400 kWh/yr that is about 46 W average. Then guess where those watts end up in your kitchen.',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'engr203-5',
    title: `Closed-system problems with no slips`,
    minutes: 13,
    goals: [
      `Solve a mixing problem and a piston problem with signs and units kept straight`,
      `Name the two slips that cost the most points and catch them`,
      `Sanity-check a first-law answer for size and sign`,
    ],
    steps: [
      {
        say: `Welcome to Unit 2. You know the first law. Now you use it on messier problems and learn the slips that cost people points, and real money on the job.`,
        board: {
          title: `Unit 2: first law with no slips`,
          lines: [
            `Same law, harder cases`,
            `Five habits for every problem`,
            `The slips people really make`,
            `Checks that catch them before you hand in`,
          ],
        },
      },
      { say: `Think of a first-law problem as an audit. Every kilojoule that enters must be found somewhere. If the books do not balance, something is wrong.` },
      {
        say: `These five habits take thirty seconds and catch most mistakes. Use them on every problem in this unit, even the easy ones.`,
        board: {
          title: `Five habits`,
          lines: [
            `1. Draw the boundary and name the system`,
            `2. List what is given, with sign and unit`,
            `3. Write the balance before any numbers`,
            `4. Solve, carrying the units through`,
            `5. Sanity-check the size and the sign`,
          ],
        },
      },
      { say: `Slip one is the sign. Heat out of the system is negative. Work done on the system is negative. Write the sign beside each number before you use it.` },
      { say: `Slip two is units. kPa times m³ gives kJ. Watts are joules per second, so 1.5 kW for 100 s is 150 kJ. Mixing J and kJ is off by a factor of 1000.` },
      {
        say: `Here is a worked case. A hot aluminum block drops into a bucket of water. The block cools and the water warms until both sit at one temperature.`,
        board: {
          title: `Hot metal into water`,
          lines: [
            `Aluminum 0.5 kg at 200 °C, c = 0.90 kJ/(kg·K)`,
            `Water 2 kg at 20 °C, c = 4.18 kJ/(kg·K)`,
            `Heat lost by block = heat gained by water`,
            `0.5 × 0.90 × (200 − T) = 2 × 4.18 × (T − 20)`,
            `T = 257.2 / 8.81 = 29.2 °C`,
          ],
        },
      },
      { say: `Notice the water barely warms. Its m c is 8.36 kJ/K against 0.45 for the block, so it takes the heat with only a small temperature rise.` },
      {
        check: {
          ask: `A 1 kg copper block (c = 0.385) at 100 °C goes into 1 kg of water at 20 °C. The final temperature is closest to which?`,
          replies: ['60 °C', '26.7 °C', '50 °C', '23.4 °C'],
          right: 1,
          why: `Copper's m c is only 0.385 kJ/K against 4.18 for the water, so the final temperature stays near the water's start. The plain average, 60 °C, ignores specific heat.`,
        },
      },
      {
        solve: {
          title: 'Aluminum block quenched in water',
          prompt: 'A 0.5 kg aluminum block at 200 °C drops into 2 kg of water at 20 °C. Use c = 0.90 for aluminum and 4.18 for water, both kJ/(kg·K). Ignore losses. Find the final temperature in °C.',
          answer: 29.2,
          tolerance: 0.2,
          unit: '°C',
          hints: [
            'Set heat lost by the block equal to heat gained by the water: 0.5 × 0.90 × (200 − T) = 2 × 4.18 × (T − 20).',
            'Expand: 90 − 0.45 T = 8.36 T − 167.2, so 257.2 = 8.81 T.',
          ],
          solution: 'Block loses 0.45 (200 − T). Water gains 8.36 (T − 20). Equal: 90 − 0.45 T = 8.36 T − 167.2, so 257.2 = 8.81 T and T = 29.2 °C. Between 20 and 200 and close to the water: sensible.',
        },
      },
      { say: `Sanity check on that answer: 29.2 °C sits between 20 and 200 and close to the water's start. Had you got 120, you would know something was wrong.` },
      {
        lab: {
          title: 'Quenching a metal block',
          at: 0,
          intro: 'Come to the demonstration table. Priya has a heated aluminum block, 0.5 kg, and an insulated bucket with 2 kg of water. Predict before she drops it.',
          steps: [
            {
              do: 'Compare the heat capacities before the drop',
              ask: 'The same heat will leave the block and enter the water. Which will change temperature more?',
              replies: ['The block, since its m c is much smaller', 'The water, since it is bigger', 'Both change by the same amount'],
              right: 0,
              why: 'The block has m c of 0.45 kJ/K, the water 8.36. The same heat moves, so the thing with the smaller m c swings further in temperature.',
            },
            {
              do: 'Drop in the block, stir and read the thermometer',
              see: 'The water settles at 29 °C. The block cooled by about 171 K while the water warmed by only about 9 K. Your prediction was 29.2 °C.',
            },
            {
              do: 'Work out the heat the block gave up',
              ask: 'Use 0.5 × 0.90 × (200 − 29.2). How much heat left the block?',
              replies: ['9.5 kJ', '77 kJ', '171 kJ'],
              right: 1,
              why: '0.45 × 170.8 = 77 kJ. The water gained 2 × 4.18 × 9.2 = 77 kJ too. The books balance.',
            },
          ],
          record: 'In your own words: why did the water warm so little while the block cooled so much?',
          after: 'When two books balance to the kilojoule, you can trust the problem. Always look for the second route.',
        },
      },
      { say: `Next, a gas in a piston. Compression is the trap here, because the work is negative and the heat usually leaves.` },
      {
        say: `Watch every sign. The volume shrinks, so work is negative. Heat leaves, so Q is negative. Subtracting a negative work turns it into an addition.`,
        board: {
          title: 'Compressing at constant pressure',
          lines: [
            `P = 300 kPa, V falls from 0.05 to 0.02 m³`,
            `W = P ΔV = 300 × (−0.03) = −9 kJ`,
            `Heat leaves: Q = −14 kJ`,
            `ΔU = Q − W = −14 − (−9) = −5 kJ`,
          ],
        },
      },
      {
        solve: {
          title: 'Compressing a gas',
          prompt: 'A gas at a constant 200 kPa is compressed from 0.08 m³ to 0.03 m³ while 12 kJ of heat leaves it. What is its change in internal energy, in kJ?',
          answer: -2,
          accept: ['−2', '-2'],
          unit: 'kJ',
          hints: [
            'Work first: W = P ΔV = 200 × (0.03 − 0.08), which is negative.',
            'W = −10 kJ, Q = −12 kJ. Then ΔU = Q − W = −12 − (−10).',
          ],
          solution: 'W = 200 × (−0.05) = −10 kJ. Q = −12 kJ. ΔU = Q − W = −12 − (−10) = −2 kJ. The gas lost 12 kJ of heat but got 10 kJ back as work, so the net loss is small.',
        },
      },
      {
        check: {
          ask: `A student writes ΔU = −14 − 9 = −23 kJ for a compression with Q = −14 kJ and W = −9 kJ. What went wrong?`,
          replies: [
            'The work is −9, so subtracting it adds 9: ΔU = −5 kJ',
            'The heat should have been positive',
            'The answer should be in kPa',
            'Nothing, −23 kJ is right',
          ],
          right: 0,
          why: 'ΔU = Q − W = −14 − (−9) = −5 kJ. The student subtracted 9 instead of subtracting the negative number, which double counts the loss.',
        },
      },
      { say: `Sanity check for the piston: the gas lost 14 kJ of heat but got 9 kJ back as work, so a small net loss is right. A big loss would be suspicious.` },
      {
        say: `Print this list and keep it near your desk. Engineers use lists like this on purpose, because tired people make sign mistakes.`,
        board: {
          title: 'Your checklist',
          lines: [
            `Boundary drawn, system named`,
            `Every number has a sign and a unit`,
            `Heat out and work in are negative`,
            `Answer is the right size and the right sign`,
            `Energy found a second way, if you can`,
          ],
        },
      },
      {
        explain: {
          ask: 'Explain how you check that a mixing answer is sensible before you trust it.',
          look: ['between', 'specific heat', 'lost', 'gained', 'balance'],
          model: 'The final temperature must lie between the two starting temperatures and sit closer to the one with the bigger m c. Then I compute the heat lost and the heat gained and check that they match.',
        },
      },
      { pause: 'Questions? If signs still feel slippery, ask for one more piston problem. Signs are the most common reason a right method gives a wrong answer.' },
    ],
    recap: [
      `Run every problem through five habits: boundary, signs and units, balance, solve, sanity check.`,
      `In a mixing problem, heat lost equals heat gained. The final temperature sits closer to whichever has the bigger m c.`,
      `Work done on a system and heat leaving it are negative. Subtracting a negative work adds to ΔU.`,
      `Check a result a second way, such as computing both the heat lost and the heat gained.`,
    ],
    words: [
      { term: 'sign convention', means: 'the rule for which direction of heat and work counts as positive' },
      { term: 'heat capacity', means: 'm c, the heat needed to warm a whole object by 1 K' },
      { term: 'sanity check', means: 'asking whether an answer has a sensible size and sign' },
      { term: 'energy balance', means: 'the accounting that every kilojoule in is found somewhere' },
    ],
    homework: {
      deed: 'Predict and measure the temperature of coffee mixed with cold milk',
      how: `1. Weigh about 200 g of hot coffee or tea (say 80 °C) in a mug with a kitchen scale, and 50 g of cold milk (say 5 °C). Take both temperatures with a food thermometer.
2. Predict the mixture's temperature with heat lost = heat gained. Treat milk like water. For 200 g at 80 °C and 50 g at 5 °C the answer is 65 °C.
3. Pour, stir, and read the thermometer.
4. On one page write the five habits as headings, your numbers with signs and units, the prediction, the measurement and one reason for the gap. Keep the page.`,
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'engr203-6',
    title: `Steam tables: interpolation and finding the region`,
    minutes: 14,
    goals: [
      `Decide which table to open from T and P`,
      `Interpolate between table rows and find quality from volume`,
      `Treat a quality outside 0 to 1 as a warning`,
    ],
    steps: [
      {
        say: `Lesson 2 gave you the tables. In practice the state you need is rarely a printed row, and your first job is to know which table to open.`,
        board: {
          title: 'Tables in practice',
          lines: [
            `Real states fall between printed rows`,
            `Interpolate along a straight line`,
            `Which table? Compare T with Tsat first`,
            `A quality outside 0 to 1 is a warning`,
          ],
        },
      },
      { say: `Start with the decision, because every table mistake starts there. Look up Tsat at your pressure, then compare it with the actual temperature.` },
      {
        say: `Here is the decision as a list. Keep it beside your tables until it is automatic.`,
        board: {
          title: 'Which table?',
          lines: [
            `T < Tsat(P): compressed liquid, h ≈ hf at T`,
            `T = Tsat(P): mixture, you need a second property`,
            `T > Tsat(P): superheated vapor table`,
            `Pressure is always absolute`,
          ],
        },
      },
      { say: `Compressed liquid is easy. Liquid water barely notices pressure, so h is about hf at the same temperature. At 80 °C that is about 335 kJ/kg.` },
      {
        say: `When the state falls between two rows, assume a straight line between them. Here is the formula with a real case, steam at 325 °C.`,
        board: {
          title: 'Linear interpolation',
          lines: [
            `y = y₁ + (x − x₁)/(x₂ − x₁) × (y₂ − y₁)`,
            `Superheated steam at 1000 kPa:`,
            `300 °C: h = 3051.6     350 °C: h = 3158.2`,
            `At 325 °C: 3051.6 + 0.5 × 106.6 = 3104.9`,
          ],
        },
      },
      {
        solve: {
          title: 'Interpolating superheated steam',
          prompt: 'At 1000 kPa, h is 3051.6 kJ/kg at 300 °C and 3158.2 kJ/kg at 350 °C. Interpolate for the enthalpy at 320 °C, in kJ/kg.',
          answer: 3094.2,
          tolerance: 1,
          unit: 'kJ/kg',
          hints: [
            '320 is 20 of the 50 degrees from 300 to 350, a fraction of 0.4.',
            'h = 3051.6 + 0.4 × (3158.2 − 3051.6).',
          ],
          solution: 'Fraction = (320 − 300)/(350 − 300) = 0.4. h = 3051.6 + 0.4 × 106.6 = 3051.6 + 42.64 = 3094.2 kJ/kg.',
        },
      },
      { say: `A straight line is only an approximation. Tsat at 150 kPa is about 111.4 °C, but a line from 100 to 200 kPa gives 109.9. Use the nearest rows.` },
      {
        say: `Quality can come from any property in the dome, not just enthalpy. With specific volume: your value minus the liquid's, over the gap.`,
        board: {
          title: 'Quality from specific volume',
          lines: [
            `x = (v − vf) / (vg − vf)`,
            `100 kPa: vf = 0.001043, vg = 1.694 m³/kg`,
            `Measured v = 0.5 m³/kg`,
            `x = (0.5 − 0.001)/(1.694 − 0.001) = 0.295`,
          ],
        },
      },
      {
        solve: {
          title: 'Quality from volume',
          prompt: 'Steam at 100 kPa has a specific volume of 0.85 m³/kg. Use vf = 0.001043 and vg = 1.694 m³/kg. What is its quality x?',
          answer: 0.5,
          tolerance: 0.01,
          hints: [
            'Use x = (v − vf)/(vg − vf).',
            'x = (0.85 − 0.001)/(1.694 − 0.001).',
          ],
          solution: 'x = (0.85 − 0.001043)/(1.694 − 0.001043) = 0.849/1.693 = 0.50. Half the mass is vapor, though the vapor takes up almost all the volume.',
        },
      },
      { say: `Now the warning. If a quality comes out above 1, the water is not in the dome. It is superheated vapor, and you switch to the superheated table.` },
      {
        say: `Try it. At 200 kPa, hf is 504.7 and hfg is 2201.6. A measured enthalpy of 2900 kJ/kg gives x of 1.09, which is your signal to change tables.`,
        board: {
          title: 'Quality out of range',
          lines: [
            `200 kPa, h = 2900 kJ/kg`,
            `x = (2900 − 504.7) / 2201.6 = 1.09`,
            `x > 1: all vapor, so superheated`,
            `x < 0 would mean compressed liquid`,
          ],
        },
      },
      { say: `Always show the interpolation fraction in your work, so a checker can follow it. A bare answer cannot be audited.` },
      { say: `Gauge versus absolute is the other classic trap. The atmosphere adds about 101 kPa, and tables always want the total.` },
      {
        check: {
          ask: `Water at 500 kPa is at 120 °C. Tsat at 500 kPa is 151.8 °C. Which state is it and what do you use?`,
          replies: ['Superheated vapor, the superheated table', 'A mixture, with a quality x', 'Compressed liquid, h ≈ hf at 120 °C', 'Saturated vapor, hg'],
          right: 2,
          why: `120 °C is below the boiling temperature for that pressure, so it is liquid. For compressed liquid, h is close to hf at the same temperature.`,
        },
      },
      {
        check: {
          ask: `At 100 kPa a student gets x = −0.2 from a measured enthalpy. What does that tell you?`,
          replies: ['The water is superheated vapor', 'The water is compressed liquid, below hf', 'The water is exactly saturated vapor', 'The table has a mistake'],
          right: 1,
          why: `A negative quality means the enthalpy is below hf, so the water is liquid below its boiling point. Quality only has meaning inside the dome.`,
        },
      },
      {
        lab: {
          title: 'A steam chamber with a gauge',
          at: 0,
          intro: 'Come to the demonstration table. Priya has a sealed glass steam chamber with a pressure gauge, a thermometer and a sight glass. Decide the region.',
          steps: [
            {
              do: 'Read the pressure gauge: 100 kPa gauge',
              ask: 'The atmosphere is about 101 kPa. What absolute pressure goes into the table?',
              replies: ['100 kPa', '201 kPa', '−1 kPa'],
              right: 1,
              why: 'Tables use absolute pressure: gauge plus atmosphere, 100 + 101 = 201 kPa, about 200. Using 100 would give the wrong Tsat.',
            },
            {
              do: 'Read the thermometer: 120 °C',
              see: 'The sight glass shows fine mist and droplets. Tsat at 200 kPa is 120.2 °C, so the chamber holds a saturated mixture, and the temperature alone cannot give its enthalpy.',
            },
            {
              do: 'Measure dryness with a calorimeter: x = 0.95',
              ask: 'With hf = 504.7 and hfg = 2201.6 kJ/kg, what is h?',
              replies: ['2,596 kJ/kg', '2,706 kJ/kg', '2,201 kJ/kg'],
              right: 0,
              why: 'h = hf + x hfg = 504.7 + 0.95 × 2201.6 = 2,596 kJ/kg. The 2,706 would be pure vapor, and the 2,201 forgets hf.',
            },
            {
              do: 'Heat more at 200 kPa until the thermometer reads 150 °C',
              ask: 'The mist has vanished. What is the water now?',
              replies: ['Compressed liquid', 'Saturated liquid', 'Superheated vapor'],
              right: 2,
              why: '150 °C is above Tsat of 120.2 °C at that pressure, and the mist is gone, so it is all vapor: superheated. Now you need the superheated table.',
            },
          ],
          record: 'In your own words: in which of these readings could temperature alone fix the enthalpy, and why not in the others?',
          after: 'Say the region in words first. It decides which table, and which formula, you pick up.',
        },
      },
      { say: `Write the region in words before any number. "Compressed liquid" or "superheated" on the page stops you using the wrong row.` },
      {
        explain: {
          ask: 'Explain how you decide which table and which formula to use for a state of water given as T and P.',
          look: ['Tsat', 'compare', 'liquid', 'vapor', 'quality'],
          model: 'Look up Tsat at the pressure. Below it the water is liquid, so use hf at T. Above it, superheated, use that table. At Tsat I need a second property such as the quality.',
        },
      },
      { pause: 'Questions? Interpolation looks easy and is where many slips hide. Ask if you want another example, or a table where the line is a poor fit.' },
    ],
    recap: [
      `Compare T with Tsat at the absolute pressure first. Below is liquid, above is superheated, equal needs a second property.`,
      `Between table rows, interpolate along a straight line, using the nearest rows to keep the error small.`,
      `Inside the dome, x = (v − vf)/(vg − vf), and the same pattern works for h.`,
      `A quality above 1 or below 0 means you are outside the dome and need another table.`,
    ],
    words: [
      { term: 'interpolation', means: 'estimating a value between two table rows along a straight line' },
      { term: 'compressed liquid', means: 'liquid colder than its boiling temperature at that pressure' },
      { term: 'absolute pressure', means: 'gauge pressure plus the atmosphere, the pressure tables use' },
      { term: 'specific volume', means: 'volume per kilogram, v, in m³/kg' },
    ],
    homework: {
      deed: 'Interpolate three steam table values and check them against the source',
      how: `1. Open the NIST Chemistry WebBook fluid properties page, choose water, and pick the isobaric option.
2. Write down, from the page, h at 1 MPa (1000 kPa) for 300 °C and 350 °C.
3. Interpolate by hand for 325 °C and for 340 °C.
4. Ask the page for those two temperatures directly and compare. Write the size of each error and one sentence on why a straight line is not exact.
5. Keep the page with the calculations.`,
      link: 'https://webbook.nist.gov/chemistry/fluid/',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'engr203-7',
    title: `Refereeing a claim with the second law`,
    minutes: 13,
    goals: [
      `Test an engine or heat pump claim against its Carnot limit`,
      `Compute entropy change for a liquid whose temperature changes`,
      `Say how much of its limit a real machine reaches`,
    ],
    steps: [
      {
        say: `The second law is a referee. You meet claims: an inventor's engine, a brochure's COP. Three quick tests tell you if a claim can be true.`,
        board: {
          title: 'The second law as referee',
          lines: [
            `Test 1: Carnot limit, in kelvin`,
            `Test 2: Carnot COP for pumps and fridges`,
            `Test 3: total entropy must not fall`,
            `Real machines land well below the limit`,
          ],
        },
      },
      { say: `Test 1 is the Carnot limit. Convert to kelvin, compute 1 − T_C/T_H and compare. A claim above the limit is impossible, whatever the design.` },
      {
        say: `Here is a claim to referee. The arithmetic inside the claim is fine, but the second law caps it.`,
        board: {
          title: 'A claim on trial',
          lines: [
            `Source 600 K, sink 300 K, takes in 1000 kJ`,
            `Inventor rejects 450 kJ, so W = 550 kJ, η = 55%`,
            `Carnot limit: 1 − 300/600 = 50%`,
            `55% > 50%: impossible`,
          ],
        },
      },
      {
        check: {
          ask: `An engine runs between 700 K and 300 K and is claimed to reach 45% efficiency. What is your verdict?`,
          replies: [
            'Impossible, the limit is 43%',
            'Possible, since the limit is 57%',
            'Impossible, no engine passes 40%',
            'Possible, since 45% is under 100%',
          ],
          right: 1,
          why: `Carnot limit = 1 − 300/700 = 57%. A claim of 45% is below it, so it is not ruled out, though 45% would be a very good real engine. The 43% is T_C/T_H, the wrong half.`,
        },
      },
      { say: `Test 2 is the same idea for a heat pump or fridge. The best COP depends only on the two temperatures and shrinks as the lift grows.` },
      {
        say: `Heating a house to 21 °C from 7 °C air is a small lift, so the limit is high. A freezing day makes the lift bigger and the limit drops.`,
        board: {
          title: 'Carnot COP',
          lines: [
            `Heat pump:    COP_max = T_H / (T_H − T_C)`,
            `Refrigerator: COP_max = T_C / (T_H − T_C)`,
            `House 294 K, outdoors 280 K: 294 / 14 = 21`,
            `Smaller lift, higher COP. Always kelvin.`,
          ],
        },
      },
      {
        solve: {
          title: 'Heat pump limit on a cold day',
          prompt: 'A heat pump warms a house at 21 °C (294 K) from outside air at −6 °C (267 K). What is the best COP any heat pump could reach between those temperatures?',
          answer: 10.9,
          tolerance: 0.1,
          hints: [
            'Use COP_max = T_H / (T_H − T_C) with kelvin temperatures.',
            'The lift is 294 − 267 = 27 K, so 294 / 27.',
          ],
          solution: 'COP_max = T_H / (T_H − T_C) = 294 / (294 − 267) = 294 / 27 = 10.9. A real unit would reach well under this, often a third to a half.',
        },
      },
      { say: `A real heat pump often reaches about a third to a half of its Carnot COP. A real COP of 3.5 where the limit is 10.9 is normal, not a failure.` },
      {
        say: `Test 3 needs entropy when temperature changes. Q/T only works at one steady temperature. For a liquid use m c times the log of the ratio.`,
        board: {
          title: 'Entropy of a heated liquid',
          lines: [
            `ΔS = m c ln(T₂ / T₁)   kelvin, natural log`,
            `1 kg water, 300 K to 350 K`,
            `ΔS = 4.18 × ln(350/300) = 0.644 kJ/K`,
            `Q/T fails here: the temperature moves`,
          ],
        },
      },
      {
        solve: {
          title: 'Entropy of heating water',
          prompt: 'How much does the entropy of 2 kg of water change as it is heated from 300 K to 360 K? Use c = 4.18 kJ/(kg·K), in kJ/K.',
          answer: 1.524,
          tolerance: 0.01,
          unit: 'kJ/K',
          hints: [
            'ΔS = m c ln(T₂/T₁), with the natural log.',
            'ln(360/300) = ln 1.2 = 0.1823. Multiply by 2 × 4.18.',
          ],
          solution: 'ΔS = 2 × 4.18 × ln(360/300) = 8.36 × 0.1823 = 1.524 kJ/K. Entropy of the water rises as it takes in heat.',
        },
      },
      { say: `Heating a liquid always raises its entropy, and cooling it lowers it. Check the sign of your answer against that.` },
      { say: `Slip to avoid: Celsius inside the logarithm. For 20 °C to 80 °C, ln(80/20) is 1.39, but the true ratio is 353/293, which gives 0.19.` },
      { say: `One more idea: compare a machine with its own limit. Divide actual efficiency by Carnot efficiency to see how much room is left.` },
      { say: `A good verdict shows both numbers, the one computed and the one claimed, not just the word "impossible".` },
      {
        check: {
          ask: `An engine between 363 K and 293 K has an efficiency of 6%, and its Carnot limit is 19.3%. About what fraction of its limit does it reach?`,
          replies: ['About 31%', 'About 6%', 'About 13%', 'About 100%'],
          right: 0,
          why: `6 ÷ 19.3 = 0.31, so it reaches about a third of the limit. The rest goes to friction and heat leaking across the gap.`,
        },
      },
      { say: `Referees write the verdict in one line with the numbers: "Impossible: 55% exceeds the Carnot limit of 50%." Practice saying yours that way.` },
      {
        lab: {
          title: 'Refereeing the heat engine',
          at: 2,
          intro: 'Come back to the heat engine. Kofi has it running between a hot plate and a cold one, and we will referee its numbers.',
          steps: [
            {
              do: 'Read the plates: hot 100 °C, cold 25 °C',
              ask: 'In kelvin that is 373 K and 298 K. What is the Carnot limit?',
              replies: ['About 20%', 'About 75%', 'About 25%'],
              right: 0,
              why: '1 − 298/373 = 0.201, about 20%. Using Celsius, 1 − 25/100, would say 75%, which is wrong.',
            },
            {
              do: 'Log one minute of the engine running',
              see: 'Kofi’s meter shows 1,000 J of heat through the hot plate and 50 J of work at the flywheel in one minute.',
            },
            {
              do: 'Work out the efficiency',
              ask: 'Efficiency is work over heat in. What is it?',
              replies: ['50%', '5%', '20%'],
              right: 1,
              why: '50 / 1000 = 5%. The 50% slip comes from reading 50 as a percent.',
            },
            {
              do: 'Compare with the limit',
              ask: 'Actual 5% against a limit of about 20%. What fraction of the limit is that?',
              replies: ['About 5%', 'About 100%', 'About 25%'],
              right: 2,
              why: '5 ÷ 20 = 0.25. The engine reaches a quarter of what the second law allows, so there is real room to improve.',
            },
            {
              do: 'Wrap foam round the gap between the plates',
              ask: 'Foam stops heat leaking straight across the gap. What should happen to the efficiency?',
              replies: ['It rises, since less heat is wasted', 'It falls', 'It cannot change, the limit is fixed'],
              right: 0,
              why: 'The limit stays at 20%, but a real engine moves closer to it when less heat leaks past. The limit caps the result; it does not set it.',
            },
          ],
          record: 'In your own words: why is the Carnot limit a ceiling and not a prediction?',
          after: 'The second law tells you the ceiling. Friction and leaks decide how far below it you land.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would referee a brochure that claims a heat pump COP of 12 between 7 °C and 27 °C.',
          look: ['kelvin', 'Carnot', 'limit', 'COP', 'impossible'],
          model: 'Convert to kelvin: 280 K and 300 K. The Carnot COP is 300/(300 − 280) = 15. A claim of 12 is under that but is 80% of the limit, so I would ask for test data, since real units reach about a third to a half.',
        },
      },
      { pause: 'Questions? The tests are quick. What matters is running them before you believe a number. Ask for a tougher claim to referee if you like.' },
    ],
    recap: [
      `Test an engine claim with η_max = 1 − T_C/T_H in kelvin. A claim above that is impossible.`,
      `A heat pump's best COP is T_H/(T_H − T_C), and it falls as the temperature lift grows.`,
      `For a liquid heated through a range, ΔS = m c ln(T₂/T₁), with kelvin and natural log.`,
      `Compare actual with the Carnot value to see how much of the limit a machine reaches.`,
    ],
    words: [
      { term: 'Carnot COP', means: 'the best COP of a heat pump or refrigerator between two temperatures' },
      { term: 'temperature lift', means: 'the gap between the hot and cold temperatures a pump works across' },
      { term: 'natural logarithm', means: 'ln, the log used in the entropy formula for heating a liquid' },
      { term: 'irreversibility', means: 'friction, leaks and mixing that make a real machine fall short of the limit' },
    ],
    homework: {
      deed: 'Referee the efficiency claim on a real energy product',
      how: `1. Find an advertised efficiency claim for a heat pump, air conditioner or refrigerator, on a store page or an ENERGY STAR listing.
2. Write down the claimed COP (or EER divided by 3.412) and the indoor and outdoor temperatures the rating assumes. If none is given, use 35 °C outside and 24 °C inside for cooling.
3. Convert to kelvin and compute the Carnot COP. Cooling uses T_C/(T_H − T_C), heating uses T_H/(T_H − T_C).
4. Write a two-line verdict with numbers, including what fraction of its limit the product reaches. Save a screenshot or note.`,
      link: 'https://www.energystar.gov/',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'engr203-8',
    title: `Cycle problems: mass flow, power and cross-checks`,
    minutes: 14,
    goals: [
      `Turn per-kilogram cycle results into power and cooling in kW`,
      `Cross-check a cycle with an energy balance and a Carnot ceiling`,
      `Size a refrigerant flow for a given cooling load`,
    ],
    steps: [
      {
        say: `In Lesson 4 you worked cycles per kilogram. Real machines are rated in kilowatts, so today you add flow rate and three ways to catch errors.`,
        board: {
          title: 'Cycle practice: three cross-checks',
          lines: [
            `Power = mass flow rate × work per kilogram`,
            `Balance: Q_in = W_net + Q_out`,
            `Ceiling: η stays below Carnot for the same T range`,
            `Sizes: pump work tiny, turbine work big`,
          ],
        },
      },
      {
        say: `Take the steam cycle from Lesson 4: w_net was 1086 kJ/kg. A plant circulating 20 kg of steam every second makes 20 times that, in kilowatts.`,
        board: {
          title: 'Per kilogram to power',
          lines: [
            `w_net = 1086 kJ/kg,  ṁ = 20 kg/s`,
            `Ẇ_net = 20 × 1086 = 21,720 kW`,
            `That is about 21.7 MW`,
            `kJ/kg × kg/s = kJ/s = kW`,
          ],
        },
      },
      {
        solve: {
          title: 'Power from a steam loop',
          prompt: 'The steam cycle has w_net = 1086 kJ/kg. A small plant circulates 30 kg/s. What net power does it produce, in MW?',
          answer: 32.6,
          tolerance: 0.1,
          unit: 'MW',
          hints: [
            'Multiply the flow by the work per kilogram: 30 × 1086 kJ/s.',
            '32,580 kW, and 1 MW = 1000 kW.',
          ],
          solution: 'Ẇ = ṁ w_net = 30 kg/s × 1086 kJ/kg = 32,580 kJ/s = 32,580 kW = 32.6 MW.',
        },
      },
      { say: `Notice the units did the work. If you ever get MW where you expected kW, the factor of 1000 is the first place to look.` },
      { say: `Cross-check one is the energy balance. The condenser rejects q_out = h₄ − h₁ = 2105 − 192 = 1913 kJ/kg. Then q_in should equal w_net plus q_out.` },
      {
        say: `Here is the balance with the same numbers. If your three results do not add up, one of them has an error, and you go and find it.`,
        board: {
          title: 'Balance check',
          lines: [
            `q_in = h₃ − h₂ = 3196 − 197 = 2999 kJ/kg`,
            `w_net = 1086 kJ/kg`,
            `q_out = h₄ − h₁ = 2105 − 192 = 1913 kJ/kg`,
            `1086 + 1913 = 2999 ✓`,
          ],
        },
      },
      {
        check: {
          ask: `A student's cycle has q_in = 3000, w_net = 1100 and q_out = 1700 kJ/kg. What does the balance say?`,
          replies: ['It balances', 'Something is wrong: 1100 + 1700 = 2800, not 3000', 'q_out is too large', 'w_net should be negative'],
          right: 1,
          why: `The first law requires q_in = w_net + q_out. Here the right side is 2800, so 200 kJ/kg is unaccounted for. Recheck each enthalpy before anything else.`,
        },
      },
      { say: `If a balance fails, never nudge a number to make it fit. Go back to the table and find the real slip.` },
      { say: `Cross-check two is the ceiling. The top temperature is 400 °C and the coldest is the condenser at 45.8 °C. Carnot between them caps the cycle.` },
      {
        solve: {
          title: 'Carnot ceiling for the steam cycle',
          prompt: 'The steam cycle runs between 400 °C (673 K) and 45.8 °C (319 K). What is the Carnot efficiency of those extremes, in percent?',
          answer: 52.6,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'η_max = 1 − T_C/T_H with the kelvin values given.',
            '1 − 319/673.',
          ],
          solution: 'η_max = 1 − 319/673 = 1 − 0.474 = 0.526, or 52.6%. The real cycle gets 36.2%, below the ceiling as it must. It falls short because heat enters over a range of temperatures, not all at 673 K.',
        },
      },
      { say: `The gap between 36% and 52.6% cannot all be removed. It is the price of adding heat over a range of temperatures.` },
      {
        say: `Now refrigeration. Loads come in tons: one ton of cooling is 3.517 kW. Divide the load by the heat absorbed per kilogram to get the flow.`,
        board: {
          title: 'Sizing a refrigerant flow',
          lines: [
            `1 ton of cooling = 3.517 kW`,
            `q_L = h₁ − h₄ = 143.69 kJ/kg  (R-134a)`,
            `ṁ = 3.517 / 143.69 = 0.0245 kg/s`,
            `Compressor power = ṁ × (h₂ − h₁)`,
          ],
        },
      },
      {
        solve: {
          title: 'Compressor power for one ton',
          prompt: 'For a 3.517 kW cooling load, the flow is 0.02448 kg/s. The compressor adds h₂ − h₁ = 36.23 kJ/kg. What electric power does the ideal compressor draw, in kW?',
          answer: 0.887,
          tolerance: 0.01,
          unit: 'kW',
          hints: [
            'Power = mass flow × work per kilogram.',
            '0.02448 × 36.23.',
          ],
          solution: 'Ẇ = ṁ w = 0.02448 × 36.23 = 0.887 kW. Check: 3.517 kW of cooling divided by the COP of 3.97 gives the same 0.887 kW.',
        },
      },
      { say: `One ton of cooling costs under a kilowatt of electricity in this ideal case. That is why refrigeration is a bargain per unit of heat moved.` },
      { say: `A real compressor does more work than the ideal one, so a real unit's COP is lower than this ideal 3.97. The ideal is the benchmark.` },
      {
        check: {
          ask: `Which change raises the efficiency of the steam cycle by lowering the temperature at which it rejects heat?`,
          replies: ['A higher condenser pressure', 'A lower condenser pressure', 'A bigger pump', 'A longer pipe to the turbine'],
          right: 1,
          why: `A lower condenser pressure means a lower Tsat, so heat leaves at a lower temperature and the Carnot ceiling rises. That is why plants run condensers at a partial vacuum.`,
        },
      },
      {
        lab: {
          title: 'Closing the books on a loop',
          at: 0,
          intro: 'Come to the demonstration table. Priya has metered the refrigeration loop in steady running. Check whether her numbers obey the first law.',
          steps: [
            {
              do: 'Read the meters: 400 W, 110 W and 505 W',
              ask: 'Energy in is 400 + 110. Does the condenser reading agree?',
              replies: ['Yes, 510 W vs 505 W is within about 1%', 'No, it should be exactly 400 W', 'No, it should be 290 W'],
              right: 0,
              why: 'Q_H = Q_L + W = 400 + 110 = 510 W. A 5 W gap in a metered loop is normal measurement error, about 1%.',
            },
            {
              do: 'Work out the COP of the loop',
              ask: 'COP is the cold-side heat over the electric work. What is it?',
              replies: ['About 0.28', 'About 3.6', 'About 4.6'],
              right: 1,
              why: '400 / 110 = 3.64. The 4.6 comes from 510 / 110, which is the heat pump COP, not the refrigerator COP.',
            },
            {
              do: 'Suppose the condenser meter had read 450 W',
              ask: 'What would you conclude?',
              replies: ['The loop destroys energy', 'A meter is wrong or heat leaked somewhere, so recheck', 'The COP is now 5'],
              right: 1,
              why: '510 in against 450 out leaves 60 W unaccounted, 12%. Energy is never destroyed, so find the faulty meter or the leak before reporting anything.',
            },
          ],
          record: 'In your own words: which of the three meters would you check first if the books failed to close, and why?',
          after: 'Two routes to the same number, or a balance that closes, are how engineers earn trust in a result.',
        },
      },
      { say: `Engineers write the checks into the calculation itself: a balance line and a ceiling line. A reviewer then sees the proof, not just the answer.` },
      {
        explain: {
          ask: 'Explain why you check a cycle result with a balance and a Carnot ceiling instead of trusting one calculation.',
          look: ['balance', 'ceiling', 'error', 'check', 'Carnot'],
          model: 'A single calculation can hide a slip. The balance q_in = w_net + q_out catches a wrong enthalpy, and the Carnot ceiling catches an efficiency that is too good to be true. Two independent checks make a mistake unlikely to survive.',
        },
      },
      { pause: 'Questions? That finishes Unit 2. Next unit is about how engineers use these tools on the job. Ask about any cycle you want to check.' },
    ],
    recap: [
      `Power equals mass flow times work per kilogram: kJ/kg times kg/s is kW.`,
      `A cycle balances when q_in = w_net + q_out. If it does not, an enthalpy is wrong.`,
      `A real cycle's efficiency must sit below the Carnot value for its highest and lowest temperatures.`,
      `Refrigerant flow for a load is the load divided by the heat absorbed per kilogram, and compressor power is that flow times the work per kilogram.`,
    ],
    words: [
      { term: 'mass flow rate', means: 'kilograms of fluid passing per second, ṁ' },
      { term: 'ton of cooling', means: 'a cooling rate of 3.517 kW, or 12,000 Btu per hour' },
      { term: 'cross-check', means: 'a second, independent route to test whether a result is right' },
      { term: 'ideal compressor', means: 'a compressor with no losses, giving the best case for work input' },
    ],
    homework: {
      deed: 'Check a cycle result three ways and write down the verdict',
      how: `1. Take the ideal steam cycle from the lesson (h₁ = 192, h₂ = 197, h₃ = 3196, h₄ = 2105 kJ/kg).
2. Change one number, such as h₄ = 2300 for a less efficient turbine, and recompute w_turbine, q_in, q_out and η.
3. Check the balance q_in = w_net + q_out, then the Carnot ceiling for 673 K and 319 K.
4. Write a short note: the new efficiency, whether both checks pass, and what the change cost in kW for a flow of 20 kg/s. Keep the page.`,
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'engr203-9',
    title: `An energy audit: from a bill to a recommendation`,
    minutes: 13,
    goals: [
      `Turn a daily hot water use into kWh, therms and dollars`,
      `Divide useful heat by an efficiency to get the energy a heater really buys`,
      `Write the result as a short, honest note to the owner`,
    ],
    steps: [
      {
        say: `Unit 3 is the job. Here is your first case: the owner of a small café asks what it costs to heat the water the kitchen uses each day.`,
        board: {
          title: 'The ask',
          lines: [
            `A café uses about 200 liters of hot water a day`,
            `Tap water arrives at 15 °C, the sink needs 55 °C`,
            `Electricity costs $0.15 per kWh`,
            `Question: what does that heat cost in a year?`,
          ],
        },
      },
      { say: `Start where an auditor starts: the units on the bill. Electric bills say kWh. Gas bills say therms. You must convert between them.` },
      {
        say: `One kilowatt-hour is 3600 kJ. One therm is 105,500 kJ, about 29.3 kWh. Keep these two numbers on a card, because every bill uses them.`,
        board: {
          title: 'Units on a bill',
          lines: [
            `1 kWh = 3600 kJ`,
            `1 therm = 105,500 kJ ≈ 29.3 kWh`,
            `1 liter of water ≈ 1 kg`,
            `Energy cost = kWh × price per kWh`,
          ],
        },
      },
      { say: `The physics is Lesson 1: Q = m c ΔT. Two hundred liters is 200 kg, the rise is 40 K, and c is 4.18. Work it out in kilojoules, then convert.` },
      {
        solve: {
          title: 'Daily heat in kWh',
          prompt: 'The café heats 200 kg of water a day from 15 °C to 55 °C. Use c = 4.18 kJ/(kg·K). How many kWh of heat does the water gain each day? (1 kWh = 3600 kJ.)',
          answer: 9.29,
          tolerance: 0.05,
          unit: 'kWh',
          hints: [
            'Q = m c ΔT = 200 × 4.18 × 40 in kJ.',
            'Q = 33,440 kJ. Divide by 3600 to get kWh.',
          ],
          solution: 'Q = 200 × 4.18 × 40 = 33,440 kJ. In kWh that is 33,440 / 3600 = 9.29 kWh a day. This is the heat the water gains, the floor under any bill.',
        },
      },
      {
        solve: {
          title: 'Yearly cost, electric heater',
          prompt: 'A plain electric resistance heater turns all its electricity into heat. At $0.15 per kWh, with 9.29 kWh of heat needed each day, what is the cost for a 365-day year, to the nearest dollar?',
          answer: 509,
          tolerance: 3,
          unit: 'dollars',
          hints: [
            'Daily cost = 9.29 kWh × $0.15.',
            'About $1.39 a day, times 365.',
          ],
          solution: 'Daily cost = 9.29 × 0.15 = $1.39. Over 365 days, 9.29 × 365 × 0.15 = $509. Resistance heating needs one kWh of electricity per kWh of heat.',
        },
      },
      { say: `Real heaters are not all 100 percent. A gas storage heater might be about 80 percent efficient. The energy you buy is the useful heat divided by that.` },
      {
        check: {
          ask: `A gas water heater is 80% efficient. The water needs 33,440 kJ of heat a day. How much gas energy must be burned?`,
          replies: ['26,750 kJ', '41,800 kJ', '33,440 kJ', '62,000 kJ'],
          right: 1,
          why: `Energy bought = useful heat ÷ efficiency = 33,440 / 0.80 = 41,800 kJ. Multiplying by 0.80 gives 26,750, which is less than the water needs, so it cannot be right.`,
        },
      },
      {
        say: `At $1.50 a therm, 41,800 kJ is 0.40 therm, about 59 cents a day. A heat pump water heater with a COP near 3 would need one third of the electric kWh.`,
        board: {
          title: 'Three ways to buy the same heat',
          lines: [
            `Electric resistance: 9.29 kWh, about $1.39 a day`,
            `Gas at 80%: 0.40 therm, about $0.59 a day`,
            `Heat pump, COP 3: 3.1 kWh, about $0.46 a day`,
            `Prices are examples: use the café's own bill`,
          ],
        },
      },
      { say: `Check an efficiency claim the same way: ask what is divided by what. For a heater it is useful heat over the energy you bought.` },
      { say: `Always put your numbers in a spreadsheet, in Excel or Google Sheets. One row per assumption: value, unit, and where it came from.` },
      { say: `This is a floor, not the whole bill. Tanks lose heat all day, pipes lose more, and people let taps run. Say so, or the owner will expect too much.` },
      {
        check: {
          ask: `Your model says water heating costs $509 a year. The café's bills suggest about $800 for water heating. What do you tell the owner?`,
          replies: [
            'The bills must be wrong',
            'The model is a floor; the gap points to tank and pipe losses or more use, so measure next',
            'The model is exact, so the owner is wasting $291',
            'Replace the heater immediately',
          ],
          right: 1,
          why: `A model of useful heat leaves out standby and distribution losses and any extra use. A gap is a reason to look, not a verdict, and a measurement is the next step.`,
        },
      },
      { say: `An auditor also checks a nameplate against a meter. Plates give a rated maximum, and the real draw can differ a little.` },
      {
        lab: {
          title: 'Auditing a space heater',
          at: 0,
          intro: 'Come to the demonstration table. Priya has a small electric space heater on a plug-in watt meter. Auditors check the nameplate against the meter.',
          steps: [
            {
              do: 'Read the nameplate and the meter',
              see: 'The nameplate says 1,500 W. The meter reads 1.48 kW. A small gap is normal, since the mains voltage drifts a little.',
            },
            {
              do: 'Work out two hours of use',
              ask: 'At 1.48 kW for 2 hours, how much energy does the heater use?',
              replies: ['2.96 kWh', '1.48 kWh', '5.3 kWh'],
              right: 0,
              why: 'Energy = power × time = 1.48 kW × 2 h = 2.96 kWh. Kilowatts are a rate, and kilowatt-hours are the amount.',
            },
            {
              do: 'Price it at $0.15 per kWh',
              ask: 'What do those two hours cost?',
              replies: ['$4.44', '$0.44', '$0.07'],
              right: 1,
              why: '2.96 × 0.15 = $0.44. Mixing up watts with kilowatts is a factor of 1000, and that error is common in real audits.',
            },
            {
              do: 'Ask where the electricity goes',
              ask: 'All of that electricity ends up as what?',
              replies: ['Heat in the room', 'Destroyed in the element', 'Stored in the heater'],
              right: 0,
              why: 'Energy is conserved. A resistance heater turns every kWh into a kWh of heat in the room, which is why it is 100% efficient at making heat, and an expensive way to make it.',
            },
            {
              do: 'Compare with a heat pump of COP 3',
              ask: 'The same 2.96 kWh of heat from a heat pump needs about how much electricity?',
              replies: ['About 8.9 kWh', 'About 2.96 kWh', 'About 0.99 kWh'],
              right: 2,
              why: 'Electricity = heat ÷ COP = 2.96 / 3 = 0.99 kWh. The rest of the heat is pulled from outside air.',
            },
          ],
          record: 'In your own words: what is the difference between kW and kWh, and which one is on the bill?',
          after: 'Auditors catch more mistakes from units than from physics. Check the units first.',
        },
      },
      {
        say: `Now the result. Owners read the first lines, so put the answer there, then the method, then the assumptions, then what you suggest.`,
        board: {
          title: 'A short note to the owner',
          lines: [
            `Subject: Cost of heating your kitchen water`,
            `Bottom line: about $510 a year as a floor`,
            `Method: 200 kg/day, 15 to 55 °C, m c ΔT, $0.15/kWh`,
            `Assumptions: listed with sources, losses not counted`,
            `Next step: log the water meter for one week`,
          ],
        },
      },
      {
        say: `Safety and ethics: you may measure and advise. You do not open a water heater or touch gas lines or wiring. That is for licensed trades.`,
      },
      {
        note: {
          prompt: 'Write the bottom-line sentence of your note to the owner, in your own words.',
          example: 'Heating your kitchen water takes about 9.3 kWh a day, which costs about $510 a year at least.',
        },
      },
      { pause: 'Questions? Auditing is mostly careful arithmetic and honest wording. Ask how I would handle a bill with gas and electricity mixed.' },
    ],
    recap: [
      `Heating water takes Q = m c ΔT. Convert kilojoules to kWh by dividing by 3600.`,
      `The energy you buy is useful heat divided by the equipment's efficiency or COP.`,
      `A model of useful heat is a floor. Tank and pipe losses and extra use sit on top of it.`,
      `A good audit note leads with the answer, lists its assumptions, and proposes a next measurement.`,
    ],
    words: [
      { term: 'kilowatt-hour', means: 'energy equal to 1 kW used for 1 hour, 3600 kJ, the unit on an electric bill' },
      { term: 'therm', means: 'a unit of gas energy, 105,500 kJ, used on gas bills' },
      { term: 'energy audit', means: 'a study of where a building uses energy and what it costs' },
      { term: 'standby loss', means: 'heat a stored-hot-water tank loses to the room even when no water is drawn' },
    ],
    homework: {
      deed: 'Price the hot water for one shower from your own bill',
      how: `1. Find a recent electric or gas bill. Write down the price per kWh (or per therm) after dividing the total by the energy used.
2. Look up your shower's flow, often printed on the showerhead (U.S. limit is 2.5 gallons a minute), or time how long it takes to fill a gallon jug. One gallon is 3.785 kg of water.
3. Time one shower. Assume the water arrives at 15 °C and leaves the head at 40 °C.
4. Compute Q = m c ΔT, convert to kWh, and price it with your rate. Write the cost per shower and per year at one shower a day.
5. Put it in a spreadsheet with a column for each assumption's source.`,
      link: 'https://www.energy.gov/energysaver/water-heating',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'engr203-10',
    title: `Heating and cooling a home: the heat pump brief`,
    minutes: 14,
    goals: [
      `Convert tons, Btu per hour, EER and COP between each other`,
      `Estimate the electricity a heat pump needs against baseboard heat`,
      `Write a brief that knows what a contractor must still confirm`,
    ],
    steps: [
      {
        say: `Your case: a homeowner with electric baseboard heat asks if a heat pump would save money. You write a one-page brief and are honest about limits.`,
        board: {
          title: 'The homeowner’s question',
          lines: [
            `Baseboard heat: 1 kWh of electricity per kWh of heat`,
            `Heat pump: COP of 2 to 4 in cold weather`,
            `Coldest day needs about 8 kW of heat`,
            `Electricity costs $0.15 per kWh`,
          ],
        },
      },
      { say: `First, how big a heater? That takes a heat loss calculation. U.S. contractors use Manual J. Your estimate is a sanity check, not a design.` },
      { say: `Guessing the size is a classic mistake. Too big and the unit cycles on and off. Too small and the house is cold on the worst day.` },
      {
        say: `Equipment is rated in several units. Know them all, because a brochure will use whichever one looks best.`,
        board: {
          title: 'Cooling and heating units',
          lines: [
            `1 ton of cooling = 12,000 Btu/h = 3.517 kW`,
            `EER = Btu/h of cooling per watt of electricity`,
            `COP = EER / 3.412`,
            `SEER2 and HSPF2 are season averages, not one day`,
          ],
        },
      },
      {
        solve: {
          title: 'A three-ton air conditioner',
          prompt: 'A central air conditioner is rated at 3 tons of cooling. One ton is 3.517 kW. What is its cooling capacity in kW?',
          answer: 10.55,
          tolerance: 0.05,
          unit: 'kW',
          hints: [
            'Multiply the tons by 3.517.',
            '3 × 3.517.',
          ],
          solution: '3 tons × 3.517 kW per ton = 10.55 kW of cooling. Its electric power would be about a third of that or less.',
        },
      },
      {
        solve: {
          title: 'EER to COP',
          prompt: 'A window air conditioner is rated EER 12. Using COP = EER / 3.412, what is its COP?',
          answer: 3.52,
          tolerance: 0.02,
          hints: [
            'Divide the EER by 3.412.',
            '12 / 3.412.',
          ],
          solution: 'COP = 12 / 3.412 = 3.52. That means 3.52 kW of cooling for each kW of electricity. The 3.412 is the number of Btu in a watt-hour.',
        },
      },
      { say: `The 3.412 is just the Btu in a watt-hour. Brochures use EER, SEER2 or COP, because each one looks best in some setting.` },
      {
        check: {
          ask: `A house needs 8 kW of heat. A heat pump works at a COP of 2.5 on the coldest day. How much electricity does it draw?`,
          replies: ['20 kW', '8 kW', '3.2 kW', '5.5 kW'],
          right: 2,
          why: `Electricity = heat ÷ COP = 8 / 2.5 = 3.2 kW. Multiplying gives 20 kW, which would be worse than baseboard heat. Baseboard heat needs the full 8 kW.`,
        },
      },
      { say: `COP is not one number all year. It falls as the outdoor air gets colder, because the temperature lift grows. Your Carnot check from Unit 2 shows this.` },
      {
        say: `Inside at 21 °C (294 K), look at the Carnot COP at two outdoor temperatures. Real units reach a fraction of these, but they fall the same way.`,
        board: {
          title: 'The limit falls as it gets colder',
          lines: [
            `Outdoors 5 °C (278 K): 294 / 16 = 18.4`,
            `Outdoors −5 °C (268 K): 294 / 26 = 11.3`,
            `Real units reach a third to a half of these`,
            `So real COP is higher in mild weather`,
          ],
        },
      },
      {
        solve: {
          title: 'Seasonal saving',
          prompt: 'Assume the house needs 12,000 kWh of heat per winter. Baseboard heat costs $0.15 per kWh of electricity. A heat pump averages a seasonal COP of 2.8. How many dollars a year would the heat pump save?',
          answer: 1157,
          tolerance: 5,
          unit: 'dollars',
          hints: [
            'Baseboard cost = 12,000 × 0.15. Heat pump electricity = 12,000 / 2.8 kWh.',
            'Baseboard $1,800. Heat pump 4,286 kWh × 0.15 = $643.',
          ],
          solution: 'Baseboard: 12,000 × $0.15 = $1,800. Heat pump: 12,000 / 2.8 = 4,286 kWh × $0.15 = $643. Saving = $1,800 − $643 = $1,157 a year, if the assumptions hold.',
        },
      },
      { say: `Notice every number there is an assumption: the load, the price, the COP. Give the homeowner a range, such as COP 2.4 to 3.2, and show both savings.` },
      {
        check: {
          ask: `Which sentence belongs in the brief?`,
          replies: [
            'A heat pump will save you exactly $1,157 a year',
            'A range of savings, with listed assumptions and a contractor to confirm',
            'Heat pumps are always cheaper than anything',
            'Skip the contractor, the numbers are enough',
          ],
          right: 1,
          why: `An honest brief gives a range, names its assumptions, and says who must confirm the design. Promising an exact saving is the kind of claim that damages trust.`,
        },
      },
      { say: `Put the range in the headline and your best single guess in the body. Owners remember the headline, so make it honest.` },
      {
        say: `Safety and law: handling refrigerant in the U.S. needs EPA Section 608 certification. Wiring, gas and permits need licensed trades.`,
      },
      { say: `A bench check beats a brochure. When you can, compare the delivered heat and the metered electricity directly.` },
      {
        lab: {
          title: 'A heat pump on the bench',
          at: 0,
          intro: 'Come to the demonstration table. Priya has a small heat pump on the bench with readouts for heat delivered and electricity drawn.',
          steps: [
            {
              do: 'Read the temperatures: cold side 0 °C, warm side 40 °C',
              ask: 'In kelvin that is 273 K and 313 K. What is the Carnot COP for heating?',
              replies: ['About 7.8', 'About 0.87', 'About 40'],
              right: 0,
              why: 'COP_max = T_H / (T_H − T_C) = 313 / 40 = 7.8. Using Celsius, 40 / 40, would give nonsense.',
            },
            {
              do: 'Read the meters: 450 W heat out, 150 W electricity in',
              ask: 'What is the real COP?',
              replies: ['0.33', '3.0', '300'],
              right: 1,
              why: 'COP = heat delivered ÷ electricity = 450 / 150 = 3.0. The 0.33 is upside down.',
            },
            {
              do: 'Compare with the limit',
              ask: 'The real COP is 3.0 and the limit is 7.8. About what fraction of the limit is that?',
              replies: ['About 90%', 'About 38%', 'About 3%'],
              right: 1,
              why: '3.0 ÷ 7.8 = 0.38. A real unit at about 38% of its Carnot limit is typical.',
            },
          ],
          record: 'In your own words: why does a heat pump beat baseboard heat, and when does its advantage shrink?',
          after: 'The advantage is real, and it grows in mild weather and shrinks in the deep cold.',
        },
      },
      {
        say: `Here is the shape of your brief. One page, the answer first, and a clear list of what is estimate and what a professional must confirm.`,
        board: {
          title: 'The heat pump brief',
          lines: [
            `Title and date, and who asked`,
            `Answer: a saving range in dollars a year`,
            `Method: load, COP range, price, both options`,
            `Assumptions and sources, each one listed`,
            `For a contractor: load calculation, sizing, permits`,
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: write the two or three things a contractor must confirm before the homeowner decides.',
          example: 'The real heat loss of the house, the right size of unit for the coldest day, and the permits and electrical work.',
        },
      },
      { pause: 'Questions? Brief writing is about being useful and being honest at once. Ask if you want to see how a range changes the headline.' },
    ],
    recap: [
      `One ton of cooling is 12,000 Btu/h, or 3.517 kW. COP equals EER divided by 3.412.`,
      `A heat pump's electricity is heat ÷ COP, so it needs a fraction of what baseboard heat needs.`,
      `COP falls as the outdoor air gets colder, because the temperature lift grows.`,
      `A good brief gives a range, lists its assumptions, and says what a licensed contractor must confirm.`,
    ],
    words: [
      { term: 'heat load', means: 'the heat a building loses, and a heater must supply, on its coldest design day' },
      { term: 'EER', means: 'energy efficiency ratio: Btu per hour of cooling for each watt of electricity' },
      { term: 'SEER2', means: 'a cooling efficiency rating averaged over a whole season' },
      { term: 'Manual J', means: 'the standard U.S. method for calculating a home’s heating and cooling load' },
      { term: 'design day', means: 'the hot or cold day a system must be able to handle' },
    ],
    homework: {
      deed: 'Convert the efficiency rating on a real appliance into COP',
      how: `1. Find a nameplate or label on an air conditioner, heat pump, or refrigerator in your home, a library, or an appliance store page.
2. Write down the capacity (Btu/h or tons) and the rating (EER, SEER2 or HSPF2) and the electrical power if it is listed.
3. Convert capacity to kW using 1 ton = 3.517 kW, or 1 Btu/h = 0.000293 kW.
4. Convert EER (or SEER2, or HSPF2 for heating) to COP by dividing by 3.412, then compute the electricity needed for the rated capacity.
5. Write four lines with all the numbers and units. Do not open any equipment.`,
      link: 'https://www.energystar.gov/',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'engr203-11',
    title: `A power plant heat balance and cooling water memo`,
    minutes: 14,
    goals: [
      `Split a plant's fuel energy into electricity, stack loss and condenser heat`,
      `Find a cooling water flow from the heat it must carry away`,
      `Report a plant's performance as efficiency and heat rate`,
    ],
    steps: [
      {
        say: `Your case: you are a junior engineer at a small steam plant. Your manager asks for a heat balance and the cooling water flow, and wants it in a memo.`,
        board: {
          title: 'The plant’s numbers',
          lines: [
            `Fuel heat input: 100 MW`,
            `Boiler efficiency: 90% (steam gets 90 MW)`,
            `Net electricity: 36 MW`,
            `Permit: cooling water may warm by 8 K at most`,
          ],
        },
      },
      { say: `A heat balance is the first law for the whole plant. Everything in comes out as electricity, stack loss or cooling water.` },
      {
        say: `Draw it as a diagram. Industry calls this a heat and mass balance. Each arrow carries a number with a unit, and the numbers add up.`,
        board: {
          title: 'Where the 100 MW goes',
          lines: [
            `Fuel in: 100 MW`,
            `Stack and boiler losses: 10 MW`,
            `Steam to the turbine: 90 MW`,
            `Electricity: 36 MW`,
            `Condenser heat: 54 MW`,
          ],
        },
      },
      {
        solve: {
          title: 'Condenser heat',
          prompt: 'The boiler delivers 90 MW of heat to the steam and the plant sends out 36 MW of net electricity. Ignoring small losses, how much heat does the condenser reject, in MW?',
          answer: 54,
          unit: 'MW',
          hints: [
            'First law for the steam cycle: heat in = work out + heat rejected.',
            '90 − 36.',
          ],
          solution: 'Heat in 90 MW = electricity 36 MW + condenser heat. So the condenser rejects 90 − 36 = 54 MW. It is the biggest single loss, and the second law says it cannot be avoided.',
        },
      },
      { say: `Notice two efficiencies. The cycle converts 36 of 90 MW, which is 40 percent. The whole plant converts 36 of 100 MW, which is 36 percent.` },
      { say: `Always ask which efficiency a number means: the boiler, the cycle or the whole plant. Mixing them up is a common reporting error.` },
      {
        check: {
          ask: `Which loss in the 100 MW plant is the largest?`,
          replies: ['Stack and boiler losses, 10 MW', 'Electricity transmission', 'Condenser heat, 54 MW', 'Pump work'],
          right: 2,
          why: `The condenser carries 54 of the 100 MW, more than all other losses together. That is the second law at work: a cycle must reject heat to a cold sink.`,
        },
      },
      { say: `The condenser's heat goes into cooling water from a river, lake or cooling tower. Its flow comes from the first law applied to the water: Q = ṁ c ΔT.` },
      {
        solve: {
          title: 'Cooling water flow',
          prompt: 'The condenser rejects 54 MW, which is 54,000 kW. The water may warm by 8 K and has c = 4.18 kJ/(kg·K). What mass flow of cooling water is needed, in kg/s?',
          answer: 1615,
          tolerance: 10,
          unit: 'kg/s',
          hints: [
            'Q̇ = ṁ c ΔT, so ṁ = Q̇ / (c ΔT).',
            '54,000 / (4.18 × 8).',
          ],
          solution: 'ṁ = 54,000 kW / (4.18 × 8 K) = 54,000 / 33.44 = 1,615 kg/s. That is about 1.6 cubic meters of water every second, the flow of a small river.',
        },
      },
      { say: `The flow is huge, which is why cooling towers exist: they dump the heat to the air by evaporating a little of the water.` },
      {
        say: `Cooling water is why plants sit by rivers, lakes or the sea, or use cooling towers. Discharge temperature is regulated, so 8 K is real.`,
      },
      {
        say: `Plants also report a heat rate: the fuel energy used per kWh of electricity, in Btu per kWh. Lower is better. It is 3412 divided by the efficiency.`,
        board: {
          title: 'Heat rate',
          lines: [
            `1 kWh = 3412 Btu`,
            `Heat rate = 3412 / η   (Btu per kWh)`,
            `η = 36%:  3412 / 0.36 ≈ 9,478 Btu/kWh`,
            `Lower heat rate means better efficiency`,
          ],
        },
      },
      {
        solve: {
          title: 'Heat rate of a better plant',
          prompt: 'A modern plant reaches an overall efficiency of 40%. Using heat rate = 3412 / η, what is its heat rate in Btu per kWh?',
          answer: 8530,
          tolerance: 20,
          unit: 'Btu/kWh',
          hints: [
            'Write η as a fraction, 0.40.',
            '3412 / 0.40.',
          ],
          solution: 'Heat rate = 3412 / 0.40 = 8,530 Btu/kWh. At 36% it was 9,478, so the better plant burns about 10% less fuel for the same electricity.',
        },
      },
      {
        check: {
          ask: `A plant's heat rate falls from 9,500 to 8,500 Btu/kWh. What has happened to its efficiency?`,
          replies: ['It fell', 'It rose, from about 36% to about 40%', 'It did not change', 'It doubled'],
          right: 1,
          why: `Heat rate is inverse to efficiency: 3412/9500 = 35.9% and 3412/8500 = 40.1%. Fewer Btu of fuel per kWh means a better plant.`,
        },
      },
      {
        lab: {
          title: 'The model engine’s heat balance',
          at: 2,
          intro: 'Come to the heat engine. Kofi has metered it for one minute. Close its balance the way you would a plant’s.',
          steps: [
            {
              do: 'Read the meters: 600 J of heat in, 36 J of work out',
              ask: 'Assuming no other loss, how much heat goes to the cold plate?',
              replies: ['636 J', '564 J', '36 J'],
              right: 1,
              why: 'Q_L = Q_H − W = 600 − 36 = 564 J. The cold plate gets the rest, which is why it warms.',
            },
            {
              do: 'Read the cold-plate meter: 520 J',
              ask: 'The balance should be 564 J. What do you conclude?',
              replies: ['44 J is unaccounted for, so check the meters and leaks', 'The engine made 44 J of energy', 'Nothing, 520 is close enough'],
              right: 0,
              why: 'A gap of 44 J is 7% of the heat in. That is too large to call rounding. Look for a leaking edge, a bad meter or an unmetered path.',
            },
            {
              do: 'Scale the idea up',
              ask: 'In a plant, the same check says what when stack, electricity and condenser heat sum to only 92 MW of 100?',
              replies: ['8 MW is unaccounted for and must be found', 'The plant is 92% efficient', 'The fuel was weighed wrong'],
              right: 0,
              why: 'Fuel in must equal everything out. A missing 8 MW means a loss that was not measured, such as radiation from the boiler, and a good report lists it.',
            },
          ],
          record: 'In your own words: what do you do when a heat balance does not close?',
          after: 'A balance that closes is the strongest evidence you can show your manager.',
        },
      },
      { say: `Write down the date and source of every plant number. Next year someone must be able to repeat your balance and get the same answer.` },
      {
        say: `Tools of the trade: steam property software, a spreadsheet and logged plant data. Formal tests follow codes such as ASME PTC 6 for steam turbines.`,
      },
      {
        say: `Plants run hot and under pressure, so safety comes first. Only trained, authorized staff operate them, under lockout and tagout rules.`,
        board: {
          title: 'The memo to your manager',
          lines: [
            `Bottom line: 36% overall, 40% cycle, 54 MW to the condenser`,
            `Cooling water needed: 1,615 kg/s at 8 K rise`,
            `Heat rate: about 9,480 Btu/kWh`,
            `Method and data sources, each with date`,
            `Open item: the 10 MW boiler loss is an estimate, to be measured`,
          ],
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why most of a steam plant’s fuel energy goes into the cooling water.',
          look: ['second law', 'condenser', 'reject', 'cold', 'heat'],
          model: 'The second law says a heat engine cycle must reject some heat to a cold sink. In a steam plant that is the condenser. The cooling water carries it away, so it becomes the biggest single flow of energy.',
        },
      },
      { pause: 'Questions? Plant work is bookkeeping with serious consequences, so ask about any line of the balance that is unclear.' },
    ],
    recap: [
      `A plant's heat balance is the first law for the whole plant: fuel in equals electricity plus stack losses plus condenser heat.`,
      `Cooling water flow is ṁ = Q̇ / (c ΔT), set by the heat to carry away and the allowed temperature rise.`,
      `Heat rate is 3412 / η in Btu per kWh. A lower heat rate means a better plant.`,
      `A balance that does not close means an unmeasured loss. Find it, or list it as an open item.`,
    ],
    words: [
      { term: 'heat balance', means: 'an accounting of all the energy entering and leaving a plant or device' },
      { term: 'heat rate', means: 'fuel energy used per kWh of electricity, in Btu/kWh; lower is better' },
      { term: 'cooling water', means: 'water that carries condenser heat away to a river, lake or tower' },
      { term: 'boiler efficiency', means: 'the share of the fuel’s heat that reaches the steam' },
      { term: 'lockout and tagout', means: 'safety rules that lock energy sources off before anyone works on equipment' },
    ],
    homework: {
      deed: 'Turn a published heat rate into efficiency and waste heat',
      how: `1. On the U.S. Energy Information Administration site (eia.gov), search for "average operating heat rate" and note the figure for a coal or natural gas steam plant. If you cannot find it, use 10,000 Btu/kWh.
2. Convert it: efficiency = 3412 / heat rate.
3. For a 100 MW electric output, compute the fuel heat input (100 / efficiency) and the heat rejected (input minus 100 MW).
4. Write a half-page memo with the bottom line first, the numbers with units, and the source and date of the heat rate.`,
      link: 'https://www.eia.gov/',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'engr203-12',
    title: `Design review: vendor claims, safety and honest numbers`,
    minutes: 14,
    goals: [
      `Referee a vendor brochure with the first and second laws`,
      `Explain why stored hot pressurized water is dangerous and quantify it`,
      `Document a calculation so another engineer can check it`,
    ],
    steps: [
      {
        say: `Your case: a purchasing manager hands you two vendor brochures and asks, "Are these claims believable?" You answer with numbers and a clear note.`,
        board: {
          title: 'Two brochure claims',
          lines: [
            `A: electric heater, 1.5 kW in, 1.8 kW of heat out`,
            `B: heat pump dryer, COP 4, source 5 °C, sink 60 °C`,
            `Tools: first law, Carnot COP, your judgment`,
            `Output: a verdict with numbers, in plain words`,
          ],
        },
      },
      { say: `Claim A says 120 percent. For a plain resistance heater, heat out cannot exceed energy in. The first law forbids it. A heat pump is different.` },
      { say: `Heat pumps can exceed 100 percent, because they move heat instead of making it. That is a COP above 1. Watch the wording: some brochures blur the two.` },
      {
        say: `Claim B is plausible on its face. Test it: convert 5 °C and 60 °C to kelvin and find the best COP any heat pump could reach.`,
      },
      {
        solve: {
          title: 'Carnot limit for the dryer',
          prompt: 'A heat pump lifts heat from 5 °C (278 K) to 60 °C (333 K). What is the best COP any heat pump could have between those temperatures?',
          answer: 6.05,
          tolerance: 0.05,
          hints: [
            'COP_max = T_H / (T_H − T_C).',
            '333 / (333 − 278).',
          ],
          solution: 'COP_max = 333 / 55 = 6.05. The claim of 4 is below that, so it is not ruled out. But it is 66% of the limit, far above what real machines at this lift usually reach.',
        },
      },
      {
        check: {
          ask: `Claim B's COP of 4 is 66% of the Carnot limit of 6.05. What should your verdict say?`,
          replies: [
            'Impossible, since it is below 100%',
            'Possible but very high; ask the vendor for independent test data',
            'Certainly true, since it is below the limit',
            'Irrelevant, since the limit is only a rule of thumb',
          ],
          right: 1,
          why: `The limit rules out only what is above it. A claim at two thirds of Carnot is not impossible but is unusual, so asking for test data is the honest, useful answer.`,
        },
      },
      {
        say: `Now safety, with numbers. Water at 150 °C stays liquid only under pressure, about 476 kPa. If the vessel splits, part of it flashes to steam at once.`,
        board: {
          title: 'Flash steam from hot pressurized water',
          lines: [
            `Sat. liquid at 150 °C: hf = 632.2 kJ/kg`,
            `Released to 100 kPa: hf = 417.5, hfg = 2257.5`,
            `x = (632.2 − 417.5) / 2257.5 = 0.095`,
            `9.5% of the water becomes steam instantly`,
          ],
        },
      },
      {
        solve: {
          title: 'How much flashes',
          prompt: 'Saturated liquid water at 150 °C (hf = 632.2 kJ/kg) escapes to 100 kPa, where hf = 417.5 and hfg = 2257.5 kJ/kg. What percent of it flashes to steam?',
          answer: 9.5,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'No heat is exchanged, so h stays at 632.2. Find the quality: x = (h − hf)/hfg at 100 kPa.',
            '(632.2 − 417.5) / 2257.5.',
          ],
          solution: 'x = (632.2 − 417.5)/2257.5 = 214.7/2257.5 = 0.095, so 9.5% flashes. From 100 kg of water, 9.5 kg of steam at 100 kPa fills about 16 m³, roughly 150 times the water it came from.',
        },
      },
      { say: `Say it plainly in a review: "A vessel holding 100 kg of water at 150 °C would release about 9.5 kg of steam in an instant." Numbers make a risk real.` },
      { say: `That sudden jump in volume makes a failed hot-water or steam vessel violent and scalding. Relief valves prevent it. Never tamper with them.` },
      { say: `In the U.S., pressure vessels and boilers follow the ASME Boiler and Pressure Vessel Code and are inspected. Your calculation never replaces that.` },
      {
        say: `Here is the review in one picture. For every claim, name the law, show the number and give a verdict.`,
        board: {
          title: 'The review pattern',
          lines: [
            `Claim: what is stated, with units`,
            `Law: first law, Carnot or entropy`,
            `Number: your own calculation`,
            `Verdict: impossible, plausible or needs data`,
          ],
        },
      },
      {
        check: {
          ask: `During a review someone suggests plugging a stuck relief valve on a hot-water tank to stop the dripping. What is right?`,
          replies: [
            'Plug it, if the tank seems fine',
            'Never plug it; call a licensed plumber to fix the cause',
            'Replace it with a smaller one',
            'Ignore it, since drips do not matter',
          ],
          right: 1,
          why: `A relief valve is the last protection against over-pressure. Plugging it removes that protection. The fix is a licensed professional, not a plug.`,
        },
      },
      {
        lab: {
          title: 'Reviewing a brochure',
          at: 0,
          intro: 'Come to the demonstration table. Priya has two real-looking brochure claims taped to the bench. Referee them like a design reviewer.',
          steps: [
            {
              do: 'Read claim one: "Heater: 1.5 kW in, 1.8 kW of heat out"',
              ask: 'What does the first law say about a resistance heater?',
              replies: ['Heat out cannot exceed energy in, so the claim is impossible', 'Fine, since 120% beats 100%', 'Fine if it has a fan'],
              right: 0,
              why: 'A resistance heater turns electricity into heat one for one. 1.8 kW out of 1.5 kW in would create energy. Only a heat pump, which moves heat, can do that.',
            },
            {
              do: 'Read claim two: "COP 4 from 5 °C air to 60 °C hot air"',
              ask: 'The Carnot limit is 6.05. What is the fair verdict?',
              replies: ['Impossible', 'Possible but high; request test data', 'Certain'],
              right: 1,
              why: 'Below the limit, so not impossible, but at 66% of Carnot it deserves a request for independent test results.',
            },
            {
              do: 'Choose what to write to the manager',
              ask: 'Which note is best?',
              replies: [
                'Claim 1 breaks the first law; claim 2 needs test data; do not buy yet',
                'Both claims are probably fine.',
                'Both are lies.',
              ],
              right: 0,
              why: 'It states what is impossible and why, what is only unproven, and what to do. It avoids both blind trust and name-calling.',
            },
          ],
          record: 'In your own words: how does a claim that is impossible differ from one that is merely unproven?',
          after: 'Impossible claims break a law. Unproven ones only need evidence. Your note should say which is which.',
        },
      },
      { say: `Keep your tone steady. You are checking the number, not the person. That keeps a review useful and the vendor willing to answer.` },
      {
        say: `Document your calculation so another engineer can check it. A calc sheet is a page with the same parts every time, and a second person reviews it.`,
        board: {
          title: 'A calculation sheet',
          lines: [
            `Given: numbers with units and their source`,
            `Find: the one question being answered`,
            `Assumptions: each one listed`,
            `Solution: steps with units carried through`,
            `Check: second route, reviewer's initials and date`,
          ],
        },
      },
      {
        say: `Ethics is part of the job. Codes such as the U.S. NSPE code put public safety first and ask for honesty in claims.`,
      },
      {
        explain: {
          ask: 'Explain how you would tell a manager that a vendor’s number is impossible, without being rude.',
          look: ['law', 'impossible', 'calculation', 'evidence', 'data'],
          model: 'I would show the calculation and name the law it breaks: heat out cannot exceed energy in for a plain heater. I would say the number cannot be true, ask the vendor to explain, and ask for test data before any purchase.',
        },
      },
      { pause: 'Questions? That is the end of Unit 3. In Unit 4 you plan, run and finish a real project of your own. Ask about anything from the cases.' },
    ],
    recap: [
      `A resistance heater cannot give more heat than the electricity it uses. Only a heat pump, which moves heat, can have a COP above 1.`,
      `A claim under its Carnot limit is not impossible, but one close to the limit is unusual and needs evidence.`,
      `Hot water at 150 °C flashes about 9.5% to steam when released to the atmosphere, and its volume leaps roughly 150 times.`,
      `Document a calculation with its givens, assumptions, steps and a check, and let a second person review it.`,
    ],
    words: [
      { term: 'flash steam', means: 'steam that forms at once when hot pressurized water is released to a lower pressure' },
      { term: 'relief valve', means: 'a safety valve that opens to release pressure before a vessel can fail' },
      { term: 'calculation sheet', means: 'a page recording givens, assumptions, steps and a check, so others can verify' },
      { term: 'design review', means: 'a meeting or note where others check a design or claim before it goes ahead' },
    ],
    homework: {
      deed: 'Write a half-page review of an efficiency claim on a real product',
      how: `1. Pick a product listing with an efficiency number: a heat pump, refrigerator, water heater or dryer. An ENERGY STAR page is a good source.
2. Write down the claim, its units, and the conditions it assumes.
3. Test it: if it is a heat pump or refrigerator, find the Carnot COP between the stated temperatures in kelvin; if a heater, check heat out against energy in.
4. Write a half-page review with a plain verdict (impossible, plausible or needs data), the numbers, and one question for the seller. Keep the page.`,
      link: 'https://www.energystar.gov/productfinder/',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'engr203-13',
    title: `Project plan: a kettle energy test`,
    minutes: 13,
    goals: [
      `State a measurable question and predict its answer with Q = m c ΔT`,
      `Choose what to keep fixed, what to measure and how to stay safe`,
      `Lay out a one-page plan with a blank data table`,
    ],
    steps: [
      {
        say: `Welcome to Unit 4, your own project. Over four lessons you measure how efficiently a kettle heats water, and you write it up like an engineer.`,
        board: {
          title: 'Your project: a kettle energy test',
          lines: [
            `Question: how much electricity reaches the water?`,
            `Measure: water mass, temperatures, time, power`,
            `Compare with the physics you already know`,
            `Deliver: a one-page report you keep`,
          ],
        },
      },
      { say: `Why a kettle? It is a pure heater. Almost all the electricity becomes heat, so the question is how much of it ends up in the water.` },
      { say: `You need an electric kettle, a kitchen scale, a thermometer and a phone timer. Borrow a kettle if you must. Its base shows the power in watts.` },
      {
        say: `Here is the whole project in three formulas. The water gains Q. The kettle draws E. Their ratio is the efficiency. You have used all three before.`,
        board: {
          title: 'Efficiency of a heater',
          lines: [
            `Useful heat: Q = m c ΔT   (c = 4.18 kJ/(kg·K))`,
            `Energy used: E = P × t   (1,500 W × 150 s = 225 kJ)`,
            `Efficiency: η = Q / E`,
            `Ideal case, no losses: t = Q / P`,
          ],
        },
      },
      { say: `Make a prediction first. A project without one only collects numbers. Compute what an ideal kettle would do, then compare yours.` },
      {
        solve: {
          title: 'Ideal heating time',
          prompt: 'An ideal 1,500 W kettle with no losses heats 1.0 kg of water from 20 °C to 90 °C. How many seconds does it take? Use c = 4.18 kJ/(kg·K).',
          answer: 195,
          tolerance: 2,
          unit: 'seconds',
          hints: [
            'Heat needed: Q = 1.0 × 4.18 × 70 in kJ.',
            'Q = 292.6 kJ. Time = Q / P with P = 1.5 kW.',
          ],
          solution: 'Q = 1.0 × 4.18 × 70 = 292.6 kJ. At 1.5 kJ every second, t = 292.6 / 1.5 = 195 s. A real kettle needs somewhat more, and the extra tells you the losses.',
        },
      },
      {
        say: `Decide what stays fixed. If everything is the same, differences between trials are measurement scatter, and you can measure that scatter.`,
        board: {
          title: 'What stays the same',
          lines: [
            `Same kettle, same water mass in grams`,
            `Start temperature near the cold tap, logged`,
            `Same run time every trial: 150 s`,
            `Stir, then read the thermometer`,
            `At least three trials`,
          ],
        },
      },
      { say: `Run for a fixed time, not to the boil. A kettle switches itself off at the boil, which muddles the timing. A fixed 150 seconds controls the energy.` },
      {
        solve: {
          title: 'The ideal temperature rise',
          prompt: 'In 150 s a 1,500 W kettle supplies 225 kJ. If all of it warmed 1.0 kg of water, what temperature rise in kelvin would you see? Use c = 4.18 kJ/(kg·K).',
          answer: 53.8,
          tolerance: 0.2,
          unit: 'K',
          hints: [
            'ΔT = Q / (m c).',
            '225 / (1.0 × 4.18).',
          ],
          solution: 'ΔT = Q / (m c) = 225 / 4.18 = 53.8 K. Starting from 20 °C the ideal end is 73.8 °C. A real kettle will read lower, and your gap is the result.',
        },
      },
      { say: `Safety goes in the plan. Dry counter, water between the min and max lines, dry hands on the plug, unplug before reaching in. Steam scalds.` },
      {
        check: {
          ask: `Which is the best question for the project?`,
          replies: ['Is my kettle good?', 'What fraction of the electricity ends up in the water?', 'Which kettle looks best?', 'How loud is it?'],
          right: 1,
          why: `A good project question can be answered with numbers. A fraction of electricity is measurable. "Good", "best" and "loud" are opinions with no unit.`,
        },
      },
      {
        check: {
          ask: `Why run for a fixed 150 seconds instead of until the kettle boils?`,
          replies: [
            'Boiling water cannot be measured',
            'The automatic switch-off makes timing messy and the energy uncontrolled',
            'A fixed time makes the kettle faster',
            'Because the law requires it',
          ],
          right: 1,
          why: `With a fixed time, the electrical energy is known: power times time. Running to the boil lets the switch-off decide, and it varies from run to run.`,
        },
      },
      {
        lab: {
          title: 'Piloting the test on the bench',
          at: 0,
          intro: 'Come to the demonstration table. Priya has a small kettle and a thermometer set up. Run a pilot before you commit to the plan.',
          steps: [
            {
              do: 'Review the planned trial: 1.0 kg, 20 to 90 °C, 1,500 W',
              ask: 'What is the ideal heating time with no losses?',
              replies: ['About 195 s', 'About 292 s', 'About 3 s'],
              right: 0,
              why: 'Q = 292.6 kJ at 1.5 kW gives 195 s. The 292 comes from forgetting that a kilowatt is 1 kJ per second.',
            },
            {
              do: 'Priya runs the pilot',
              see: 'The kettle takes 218 s to bring 1.0 kg from 20 °C to 90 °C. The clock ran from switch-on to the thermometer reading.',
            },
            {
              do: 'Compare the pilot with the ideal',
              ask: 'The ideal was 195 s and the pilot took 218 s. About what is the efficiency?',
              replies: ['About 112%', 'About 11%', 'About 89%'],
              right: 2,
              why: 'Efficiency = ideal time ÷ actual time = 195 / 218 = 0.89. An efficiency above 100% would mean energy from nowhere, so the first answer cannot be right.',
            },
            {
              do: 'Decide the rules for your own trials',
              ask: 'Which of these should you change between plain trials?',
              replies: ['The water mass, at random', 'Nothing, except what you are testing', 'The thermometer position'],
              right: 1,
              why: 'For plain trials, keep everything fixed. Then the differences you see are scatter, and you can report how large it is.',
            },
          ],
          record: 'In your own words: what makes this pilot useful before you do the real trials?',
          after: 'A pilot finds the slips in a plan while they are still cheap to fix.',
        },
      },
      { say: `Keep a pen with the kettle. Writing numbers on the back of your hand or in your head is how data gets lost.` },
      { say: `A prediction can be wrong, and that is fine. The gap between prediction and result is where the learning is.` },
      { say: `Decide now what success looks like: three trials that agree within a few percent, and a result you can explain. Write it in the plan.` },
      {
        say: `Last, write the plan on one page. It is a script for your next sitting, and the first thing a reviewer asks to see.`,
        board: {
          title: 'The plan page',
          lines: [
            `Title, date, question`,
            `Prediction, with the calculation`,
            `Materials and numbered steps`,
            `Safety line in your own words`,
            `Data table with blank rows`,
          ],
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why the plan must give a prediction before you take any data.',
          look: ['prediction', 'compare', 'gap', 'physics', 'check'],
          model: 'A prediction from the physics gives me something to compare the data with. If the result is far off, I know to look for a mistake or a loss. Without a prediction, any number looks plausible.',
        },
      },
      { pause: 'Questions? A plan that feels too simple is usually a good plan. Ask if you are unsure what to keep fixed or how to word the safety line.' },
    ],
    recap: [
      `A good project question can be answered with numbers: here, what fraction of the electricity reaches the water.`,
      `Efficiency is Q / E, with Q = m c ΔT in the water and E = P × t from the kettle's power and the run time.`,
      `Predict first, keep everything fixed in plain trials, and run for a fixed time rather than to the boil.`,
      `The plan page holds the question, the prediction, the steps, a safety line and a blank data table.`,
    ],
    words: [
      { term: 'efficiency', means: 'useful energy out divided by energy put in, η' },
      { term: 'prediction', means: 'a number you work out from the physics before you measure' },
      { term: 'control', means: 'keeping a quantity the same in every trial so it cannot confuse the result' },
      { term: 'trial', means: 'one complete run of the test, with its own row of data' },
      { term: 'nameplate', means: 'the label on a device giving its rated power and other numbers' },
    ],
    homework: {
      deed: 'Write the one-page plan for your kettle energy test',
      how: `1. Find an electric kettle and read its power in watts from the base or label. Borrow one if needed, or use an electric pot with a stated power.
2. Write the question and your prediction. The ideal rise in 150 s for 1.0 kg of water is P (in kW) × 150 ÷ 4.18, which is 53.8 K at 1.5 kW. Use your own P.
3. List materials (kitchen scale, thermometer, timer) and numbered steps. Fix the water mass, a 150 s run and the cooling time between trials.
4. Write a safety line: dry counter, below the max line, unplug before reaching in.
5. Draw a data table with columns trial, mass in g, start °C, end °C and time in s, with three blank rows. Keep the page.`,
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'engr203-14',
    title: `Project run: three timed trials and a clean log`,
    minutes: 13,
    goals: [
      `Run a trial the same way each time and log it as you go`,
      `Compute one trial's efficiency from its row of data`,
      `Explain how a small thermometer error shifts the result`,
    ],
    steps: [
      {
        say: `Today is data day. Your plan is the script. Follow it the same way every trial, and write each number down the moment you read it.`,
        board: {
          title: 'Run day',
          lines: [
            `Check the plan and the safety line`,
            `Weigh, read start temperature, run 150 s, unplug`,
            `Stir, read, write it down at once`,
            `Three trials, identical steps`,
          ],
        },
      },
      { say: `Weigh the water on the scale. Tare the kettle first so the scale shows the water alone, aiming for about 1,000 grams, and write the exact figure.` },
      { say: `Read the water temperature before you switch on. Tap water is often 15 to 20 °C. Log what it is, even if it is not the number you planned.` },
      {
        say: `Here is one trial in five steps. The switch-off is yours at 150 seconds, so unplug on the timer, and only then reach in.`,
        board: {
          title: 'One trial',
          lines: [
            `1. Log water mass and start temperature`,
            `2. Switch on and start the timer together`,
            `3. At 150 s, switch off and unplug`,
            `4. Stir with a wooden spoon, then read the end temperature`,
            `5. Write mass, start, end and time in the table`,
          ],
        },
      },
      { say: `Stir before you read. Hot water rises, so the top is hotter than the middle. A reading taken near the element or at the top is too high.` },
      { say: `Write what you see, not what you hoped for. If the thermometer says 65, write 65. Honest numbers are the product of this lesson.` },
      {
        say: `Here is a sample table. Yours will differ. Keep a notes column and write anything odd: a drip, a slow tap, a late unplug.`,
        board: {
          title: 'Sample data table',
          lines: [
            `Trial | mass g | start °C | end °C | time s`,
            `  1   |  1000  |    19    |   64   |  150`,
            `  2   |  1000  |    19    |   65   |  150`,
            `  3   |   998  |    20    |   65   |  150`,
            `Power from the nameplate: 1,500 W`,
          ],
        },
      },
      {
        solve: {
          title: 'Efficiency of one trial',
          prompt: 'Trial 2: 1.000 kg of water rose from 19 °C to 65 °C in 150 s on a 1,500 W kettle. Find the efficiency in percent. Use c = 4.18 kJ/(kg·K).',
          answer: 85.5,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Q = m c ΔT = 1.000 × 4.18 × 46. E = 1.5 kW × 150 s.',
            'Q = 192.3 kJ and E = 225 kJ. Efficiency = Q / E.',
          ],
          solution: 'ΔT = 65 − 19 = 46 K. Q = 4.18 × 46 = 192.3 kJ. E = 1500 W × 150 s = 225 kJ. η = 192.3 / 225 = 0.855, so 85.5%.',
        },
      },
      {
        say: `Small errors matter. If your thermometer reads 3 K high, the true rise is smaller, and the efficiency you report drops by almost six points.`,
        board: {
          title: 'How a 3 K error moves the answer',
          lines: [
            `Read rise 46 K:  η = 4.18 × 46 / 225 = 85.5%`,
            `True rise 43 K:  η = 4.18 × 43 / 225 = 79.9%`,
            `A 3 K error shifts η by 5.6 points`,
            `Read to 0.5 °C, and stir first`,
          ],
        },
      },
      {
        solve: {
          title: 'A thermometer reading 3 K high',
          prompt: 'The rise you recorded was 46 K, but you later learn the end reading was 3 K too high, so the true rise was 43 K. With 1.000 kg, c = 4.18 and E = 225 kJ, what is the corrected efficiency in percent?',
          answer: 79.9,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Use the true rise: Q = 4.18 × 43.',
            'Q = 179.7 kJ. Divide by 225.',
          ],
          solution: 'Q = 4.18 × 43 = 179.7 kJ. η = 179.7 / 225 = 0.799, so 79.9%. The error moved the answer by 5.6 points, which is why you check your thermometer in ice water and boiling water if you can.',
        },
      },
      { say: `Take the power from the base. Mains voltage drifts, so a plug-in watt meter, which some libraries lend, gives a better figure. It is optional.` },
      { say: `Between trials, let the kettle cool and refill with cold tap water. Write down how long you waited, because a warm kettle changes the result.` },
      { say: `If a trial goes wrong, say you spilled or unplugged late, mark it bad and do another. Never delete it. The log should show what really happened.` },
      { say: `Photograph your table or keep the sheet. You need it for the report, and a record that exists beats a memory.` },
      {
        check: {
          ask: `Your thermometer reads 71 °C near the surface and 66 °C after stirring. Which do you log?`,
          replies: ['66 °C, after stirring', '71 °C, the higher number', 'The average, 68.5 °C', 'Neither'],
          right: 0,
          why: `The stirred reading represents the water as a whole. The surface is hotter because warm water rises, so it overstates the energy the water gained.`,
        },
      },
      {
        check: {
          ask: `You unplugged a trial 20 seconds late. What do you do?`,
          replies: ['Delete it quietly', 'Change the time to 150 s in the log', 'Mark it bad, keep the note, and run another', 'Average it in anyway'],
          right: 2,
          why: `A log is a record. A bad trial stays in it with a note, and you run another. Changing the time would be falsifying data, even with good intentions.`,
        },
      },
      {
        lab: {
          title: 'Reading a log with Priya',
          at: 0,
          intro: 'Come to the demonstration table. Priya has a log sheet from a kettle run like yours. Practice reading it and spotting the slips.',
          steps: [
            {
              do: 'Read the row: 1.000 kg, 19 to 64 °C, 150 s, 1,500 W',
              ask: 'What is this trial’s efficiency?',
              replies: ['119.6%', '83.6%', '45%'],
              right: 1,
              why: 'Q = 4.18 × 45 = 188.1 kJ. E = 225 kJ. η = 83.6%. The 119.6% is the ratio upside down, and anything above 100% signals a slip.',
            },
            {
              do: 'Note the thermometer: 71 °C was read before stirring',
              ask: 'Why do we stir before reading?',
              replies: ['Hot water rises, so the top reads high; stirring evens it out', 'Stirring cools the water', 'The thermometer needs it'],
              right: 0,
              why: 'Warm water is lighter and floats, so the top is hotter than the average. Stirring mixes the water so the reading represents all of it.',
            },
            {
              do: 'A trial’s start temperature was 25 °C, not the usual 19 °C',
              ask: 'What should you do with that trial?',
              replies: ['Log the real start and use it in ΔT', 'Pretend it was 19', 'Throw it away'],
              right: 0,
              why: 'The efficiency formula only needs the actual rise, so log what happened. The trial is still good data as long as you use its own numbers.',
            },
          ],
          record: 'In your own words: what are the three things that most often spoil a log, and how do you avoid each?',
          after: 'A clean log is not a perfect run. It is an honest record of whatever happened.',
        },
      },
      {
        note: {
          prompt: 'Write your own safety line and the three things you will not do during the trials.',
          example: 'Unplug before reaching in. Never put a thermometer in a live kettle. Never fill past the max line.',
        },
      },
      { pause: 'Questions? If one trial went oddly, tell me what happened and we can decide whether to keep it, flag it, or redo it.' },
    ],
    recap: [
      `Run each trial the same way: log mass and start, run a fixed time, unplug, stir, read, and write it at once.`,
      `Efficiency of a trial is m c ΔT divided by P t. A result above 100% means a slip somewhere.`,
      `A thermometer that is a few kelvin off moves the efficiency by several points, since the rise is only about 45 K.`,
      `Never delete or edit a bad trial. Flag it, note why, and run another.`,
    ],
    words: [
      { term: 'tare', means: 'set a scale to zero with a container on it so it shows only the contents' },
      { term: 'log', means: 'a written record of each measurement as it is taken' },
      { term: 'scatter', means: 'how much repeated measurements differ from one another' },
      { term: 'systematic error', means: 'a mistake that pushes every reading the same way, like a thermometer reading high' },
    ],
    homework: {
      deed: 'Run three timed kettle trials and keep a clean log',
      how: `1. Follow your plan. Tare the kettle on the scale and add about 1,000 g of cold tap water. Write the exact mass and the start temperature.
2. Switch on and start a timer at the same moment. At 150 s switch off and, with dry hands, unplug. Never put a thermometer or hand in while it is plugged in.
3. Stir with a wooden spoon, then read the end temperature and log it at once. Write any oddity in a notes column.
4. Let the kettle cool, refill with cold water, and repeat until you have three good trials.
5. Photograph or keep the table. Mark any bad trial as bad rather than deleting it.`,
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'engr203-15',
    title: `Project check: efficiency, spread and one improvement`,
    minutes: 14,
    goals: [
      `Turn a data table into efficiencies, a mean and a spread in a spreadsheet`,
      `Judge whether a change made a real difference`,
      `Convert the result into yearly cost for a household`,
    ],
    steps: [
      {
        say: `Now your table becomes a result. Compute each trial's efficiency, then the mean, then how far apart the trials are.`,
        board: {
          title: 'From data to a result',
          lines: [
            `Efficiency per trial: η = m c ΔT / (P t)`,
            `Mean and range of the trials`,
            `Compare with your prediction`,
            `Change one thing and test it`,
          ],
        },
      },
      { say: `Use a spreadsheet. Put mass, start, end and time in columns, write one efficiency formula and copy it down. Formulas are repeatable.` },
      {
        say: `Here are the formulas for Excel or Google Sheets. Keep the units in the column headers so you never wonder what a number means.`,
        board: {
          title: 'Spreadsheet formulas',
          lines: [
            `Q (kJ):  = 4.18 * (mass/1000) * (end − start)`,
            `E (kJ):  = power * time / 1000`,
            `η (%):   = 100 * Q / E`,
            `Mean:    = AVERAGE(range)`,
            `Range:   = MAX(range) − MIN(range)`,
          ],
        },
      },
      {
        solve: {
          title: 'Mean efficiency',
          prompt: 'Three trials gave efficiencies of 83.6%, 85.5% and 83.4%. What is their mean, in percent?',
          answer: 84.2,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Add the three and divide by 3.',
            '83.6 + 85.5 + 83.4 = 252.5.',
          ],
          solution: 'Sum = 83.6 + 85.5 + 83.4 = 252.5. Mean = 252.5 / 3 = 84.2%.',
        },
      },
      { say: `Report the result with its scatter, such as 84% with trials from 83.4 to 85.5. A single number with no spread hides how much to trust it.` },
      {
        solve: {
          title: 'The plus-or-minus',
          prompt: 'The lowest trial was 83.4% and the highest was 85.5%. Half the range is a simple way to quote a plus-or-minus. What is it, in percentage points?',
          answer: 1.05,
          tolerance: 0.05,
          unit: 'points',
          hints: [
            'Range = highest − lowest.',
            '(85.5 − 83.4) / 2.',
          ],
          solution: 'Range = 85.5 − 83.4 = 2.1 points. Half is 1.05, so you can report about 84% ± 1 point, from three trials.',
        },
      },
      { say: `Compare with the prediction. The ideal rise was 53.8 K and you saw about 45, so the kettle delivered roughly 84 percent. That is plausible.` },
      {
        say: `Name where the missing energy goes. Every item here is real, and each one points to something you could test.`,
        board: {
          title: 'Where the missing 16% goes',
          lines: [
            `The kettle body warms up as well`,
            `Warm walls leak heat into the room air`,
            `A little water leaves as steam`,
            `Power and thermometer errors`,
          ],
        },
      },
      { say: `Pick one improvement and test only that. The easy one is a warm start: run the kettle again right after a trial, while its body is still warm.` },
      {
        say: `Here is how to judge a change. If the difference is bigger than the scatter inside each set, it is probably real. If not, you cannot tell.`,
        board: {
          title: 'Did the change matter?',
          lines: [
            `Cold start: mean 84.2%, range 2.1 points`,
            `Warm start: mean 88.0%, range 1.8 points`,
            `Difference: 3.8 points, larger than either range`,
            `Larger than the scatter: probably real`,
            `Smaller than the scatter: cannot tell`,
          ],
        },
      },
      {
        check: {
          ask: `Cold starts average 84% with a range of 2 points. Warm starts average 85% with a range of 2 points. What do you conclude?`,
          replies: [
            'Warm starts are clearly better',
            'The 1-point gap is inside the scatter, so you cannot tell',
            'Cold starts are better',
            'The kettle is broken',
          ],
          right: 1,
          why: `A difference smaller than the trial-to-trial spread could be chance. You would need more trials, or a bigger change, before claiming anything.`,
        },
      },
      {
        check: {
          ask: `Which is the best way to report your kettle's efficiency?`,
          replies: ['About 100%', '84.17283%', 'Pretty efficient', '84%, range 83.4 to 85.5, three trials'],
          right: 3,
          why: `A rounded result with its range and the number of trials tells the reader how much to trust it. Many decimals fake precision, and words with no number cannot be checked.`,
        },
      },
      { say: `Now turn it into money, as a client would want. Suppose a household heats 2 kg of water a day from 20 °C to boiling, using this kettle at 85 percent.` },
      {
        solve: {
          title: 'Yearly kettle cost',
          prompt: 'A household heats 2 kg of water a day from 20 °C to 100 °C in a kettle that is 85% efficient. Electricity costs $0.15 per kWh. What is the yearly cost, in dollars? (c = 4.18; 1 kWh = 3600 kJ.)',
          answer: 12,
          tolerance: 0.2,
          unit: 'dollars',
          hints: [
            'Heat per day Q = 2 × 4.18 × 80 kJ. Electricity = Q / 0.85, then ÷ 3600 for kWh.',
            'About 0.2186 kWh a day. Multiply by 365 and by 0.15.',
          ],
          solution: 'Q = 2 × 4.18 × 80 = 668.8 kJ. Electricity = 668.8 / 0.85 = 786.8 kJ = 0.2186 kWh a day. Over 365 days = 79.8 kWh, which at $0.15 costs about $12.',
        },
      },
      { say: `About twelve dollars a year is small, and that is itself a finding. Kettles are efficient and used briefly, so savings lie in how much water you heat.` },
      { say: `Be honest about limits: one kettle, one thermometer, a power taken from a label. Say what you did not control. That is how engineers earn trust.` },
      { say: `Save the spreadsheet with the formulas visible. Someone should be able to click a cell and see exactly how every number was made.` },
      {
        lab: {
          title: 'Judging two sets of trials',
          at: 0,
          intro: 'Come to the demonstration table. Priya has run two sets of trials with a kettle, cold start and warm start. Decide what the data can say.',
          steps: [
            {
              do: 'Read the cold-start set: 84.2% mean, range 2.1 points',
              see: 'Three trials: 83.4%, 83.6% and 85.5%. The scatter inside the set is about two points, so differences smaller than that tell you nothing.',
            },
            {
              do: 'Read the warm-start set: 88.0% mean, range 1.8 points',
              ask: 'The two means differ by 3.8 points. How does that compare with the scatter?',
              replies: ['Larger than either range, so probably real', 'Smaller than the scatter, so noise', 'Equal to the scatter'],
              right: 0,
              why: '3.8 points exceeds both ranges (2.1 and 1.8), so the change is unlikely to be chance. More trials would make the case stronger.',
            },
            {
              do: 'Explain the physics of a warm start',
              ask: 'Why would a warm kettle be more efficient?',
              replies: ['It needs no more energy to warm its own body, so more goes to the water', 'Warm water is lighter', 'It makes less steam'],
              right: 0,
              why: 'A cold kettle spends some of its energy warming the metal and plastic. A warm one already did, so a larger share heats the water.',
            },
          ],
          record: 'In your own words: how do you decide whether a change you tested was real?',
          after: 'Compare the difference to the scatter. That one habit separates a finding from a hunch.',
        },
      },
      {
        explain: {
          ask: 'Explain how you decide whether a change you tested made a real difference.',
          look: ['difference', 'scatter', 'range', 'trials', 'bigger'],
          model: 'I compare the difference between the two means with the scatter inside each set. If the difference is bigger than the scatter, it is probably real. If not, I cannot tell, and I need more trials or a larger change.',
        },
      },
      { pause: 'Questions? If your numbers look odd, bring them. Odd data is where the best questions start.' },
    ],
    recap: [
      `Compute η = m c ΔT / (P t) for each trial in a spreadsheet, then the mean and range.`,
      `Report a result with its range and the number of trials, not as one long decimal.`,
      `A change is probably real if its difference is bigger than the scatter within each set of trials.`,
      `Translate a result into money using kWh and the local price, and say what you did not control.`,
    ],
    words: [
      { term: 'mean', means: 'the average of a set of measurements' },
      { term: 'range', means: 'the highest value minus the lowest in a set of measurements' },
      { term: 'spreadsheet formula', means: 'a rule in a cell that calculates from other cells so results can be repeated' },
      { term: 'warm start', means: 'running the kettle while its body is still warm from a previous run' },
    ],
    homework: {
      deed: 'Compute your kettle results and test one improvement',
      how: `1. In a spreadsheet, enter your three trials and write formulas for Q, E, and efficiency, then the mean and range.
2. Write your result as "mean, range, three trials" and compare it with your 53.8 K style prediction, using your own power.
3. Choose one change, such as a warm start, and run three more trials with the same steps and safety rules. Log them.
4. Compute the new mean and range and decide whether the change is bigger than the scatter.
5. Compute the yearly cost for 2 kg of water a day at your own price per kWh. Save the spreadsheet with formulas visible.`,
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'engr203-16',
    title: `Project finish: the report, the résumé line, the story`,
    minutes: 13,
    goals: [
      `Write a one-page report that a stranger can follow`,
      `Turn the project into a true résumé bullet with a number in it`,
      `Tell the project as a sixty-second interview story`,
    ],
    steps: [
      {
        say: `You have a result. Today you package it so another person can use it, whether that is a teacher, a hiring manager or a friend.`,
        board: {
          title: 'Finish: report, résumé, story',
          lines: [
            `A one-page report anyone can follow`,
            `One résumé bullet with a number in it`,
            `A sixty-second story for an interview`,
            `What to learn next`,
          ],
        },
      },
      { say: `A report is for someone who was not there. They want the question, the answer, how far to trust it, and what to do. Put the answer near the top.` },
      {
        say: `Here is the layout. One page is a feature, because it forces you to keep only what the reader needs.`,
        board: {
          title: 'The one-page report',
          lines: [
            `Title, name and date`,
            `Question and result in two sentences`,
            `Method: what you measured, and with what`,
            `Data table and efficiency, with its range`,
            `Limits and next step`,
          ],
        },
      },
      { say: `Add one chart if you can: a bar for each trial's efficiency. A picture of the scatter shows the reader at a glance how steady the result is.` },
      { say: `Write the bottom line as a sentence a manager could repeat: "About 84% of the kettle's electricity heated the water, plus or minus 1 point."` },
      { say: `A résumé bullet is one line: an action verb, what you did, how, and the result as a number. It must be true and checkable, so keep your files.` },
      {
        say: `Here is the pattern with your project in it. The number carries the bullet, and nothing in it is exaggerated.`,
        board: {
          title: 'Résumé bullet pattern',
          lines: [
            `Verb: Measured, Tested, Analyzed, Compared`,
            `What: electric kettle heating efficiency`,
            `How: scale, thermometer, timed trials, spreadsheet`,
            `Result: 84% ± 1 point over three trials`,
            `Claim only what you did`,
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet of 20 to 45 words about your kettle test. Start with an action verb, name the method, and give the result as a percent with a plus-or-minus.',
          starter: 'Did a project about a kettle and learned about energy.',
          tests: [
            { name: '20 to 45 words', words: [20, 45] },
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Names the kettle or the water', uses: 'kettle|water', flags: 'i' },
            { name: 'Gives a result as a percent', uses: '\\d+(\\.\\d+)?\\s?%' },
            { name: 'Shows a spread with ±', uses: '±|\\+/-|plus or minus', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as Measured or Tested, then say what you measured.',
            'Include your own result like 84%, then a spread such as ± 1 point, and say how many trials.',
          ],
          solution: 'Measured the heating efficiency of an electric kettle over three timed trials with a scale, thermometer and spreadsheet, and found 84% ± 1 point of the electricity reached the water.',
          review: 'The bullet should start with an action verb, say what was measured and how, and give a real number with a spread, without claiming more than the project showed.',
          after: 'That is a line a hiring manager can picture. Make sure every word of it is true of your own project.',
        },
      },
      { say: `For a portfolio, attach the one-page report and the spreadsheet. Two files with clean names, and no private details such as your home address.` },
      { say: `Interviews ask for a story. Use four beats: the question, what you did, what you found, and what you would change. About sixty seconds, out loud.` },
      {
        say: `Here is a story built from your project. The last beat, what you would change, shows you can judge your own work.`,
        board: {
          title: 'The sixty-second story',
          lines: [
            `Question: how efficient is a kettle?`,
            `Action: three timed trials, a spreadsheet`,
            `Result: 84%, steady within about 2 points`,
            `Next time: a watt meter, and test a warm start`,
          ],
        },
      },
      { say: `Practice it out loud once with a timer. Most people are surprised how long sixty seconds is, and how often they forget to say the number.` },
      {
        check: {
          ask: `Which résumé bullet is best?`,
          replies: [
            'Expert in thermodynamics',
            'Studied heat and energy and did a kettle',
            'Measured kettle heating efficiency over three timed trials: 84% ± 1 point',
            'Super efficient kettle test, 100% accurate',
          ],
          right: 2,
          why: `It starts with a verb, names the method and gives a number with its spread. "Expert" is a claim nobody can check, and "100% accurate" is not true of any measurement.`,
        },
      },
      {
        check: {
          ask: `In your interview story, which beat shows that you can judge your own work?`,
          replies: ['The question', 'What you would change next time', 'The kettle’s brand', 'The headline result'],
          right: 1,
          why: `Saying what you would change shows you saw the limits of your own method. Interviewers look for exactly that habit.`,
        },
      },
      { say: `Where next? Fluid mechanics, ENGR 205, covers pumps and pipes. Engineering economics, ENGR 301, teaches you to price a project like this one.` },
      { say: `Keep the habit: predict, measure, check two ways, and report the range. It works on a kettle, a power plant and a spreadsheet at a job.` },
      {
        note: {
          prompt: 'Write your sixty-second story in four lines, one for each beat: question, action, result, next time.',
          example: 'I asked how efficient a kettle is. I ran three timed trials. It was about 84%. Next I would add a watt meter.',
        },
      },
      { pause: 'Questions? That finishes ENGR 203. Next you can show the report to someone and ask what was unclear. Their questions improve the page.' },
    ],
    recap: [
      `A one-page report puts the question and answer first, then method, data with its range, limits and a next step.`,
      `A résumé bullet is one true line: action verb, method, and a result with a number and its spread.`,
      `An interview story has four beats: question, action, result, and what you would change.`,
      `Predict, measure, check two ways and report the range: the habit carries to any technical job.`,
    ],
    words: [
      { term: 'executive summary', means: 'the short answer at the top of a report, for readers who stop there' },
      { term: 'résumé bullet', means: 'one line on a résumé starting with a verb and giving a result' },
      { term: 'portfolio', means: 'a small set of finished work you can show to a teacher or employer' },
      { term: 'limitation', means: 'something your method did not control that readers should know' },
    ],
    homework: {
      deed: 'Finish and share your one-page kettle report',
      how: `1. Write the one-page report: title, question and result in two sentences, method, data table, mean and range, limits, next step. Add a bar chart if you can.
2. Write your résumé bullet and your four-line interview story.
3. Send the report to one person (a teacher, friend or relative) and ask them one question: what was unclear?
4. Fix one thing they name, then save the final report, the spreadsheet and the bullet in one folder with clear file names.
5. Keep the message you sent as your proof.`,
    },
  },
];

export const EXAM = [
  {
    ask: 'A gas receives 800 kJ of heat and does 300 kJ of work on a piston. What is its change in internal energy?',
    replies: ['+1,100 kJ', '+500 kJ', '−500 kJ', '+800 kJ'],
    right: 1,
    why: 'ΔU = Q − W = 800 − 300 = +500 kJ. Adding the two gives 1,100, which treats the work as another heat input.',
  },
  {
    ask: 'How much heat warms 5 kg of water from 10 °C to 30 °C? Use c = 4.18 kJ/(kg·K).',
    replies: ['20.9 kJ', '209 kJ', '83.6 kJ', '418 kJ'],
    right: 3,
    why: 'Q = m c ΔT = 5 × 4.18 × 20 = 418 kJ. A 20 °C change is a 20 K change.',
  },
  {
    ask: 'Water is at 100 kPa and 80 °C. Tsat at 100 kPa is 99.6 °C. What is its phase?',
    replies: ['Compressed liquid', 'Saturated mixture', 'Superheated vapor', 'Saturated vapor'],
    right: 0,
    why: 'At 80 °C it is colder than the boiling temperature for that pressure, so it is still liquid: compressed (subcooled) liquid.',
  },
  {
    ask: 'Water at 100 kPa is a mixture with quality 0.5. Using hf = 417.5 and hfg = 2257.5 kJ/kg, find its enthalpy.',
    replies: ['417.5 kJ/kg', '2,257.5 kJ/kg', '1,546 kJ/kg', '2,675 kJ/kg'],
    right: 2,
    why: 'h = hf + x hfg = 417.5 + 0.5 × 2257.5 = 1,546 kJ/kg. Half the mass is vapor, so it sits halfway between hf and hg = 2,675.',
  },
  {
    ask: 'Air at 250 kPa and 300 K behaves as an ideal gas with R = 0.287 kJ/(kg·K). What is its specific volume?',
    replies: ['2.90 m³/kg', '0.344 m³/kg', '86.1 m³/kg', '1.0 m³/kg'],
    right: 1,
    why: 'v = R T / P = 0.287 × 300 / 250 = 0.344 m³/kg. The 2.90 is the density in kg/m³, not a volume per kilogram. The 86.1 forgets to divide by P.',
  },
  {
    ask: 'An engine runs between a hot source at 427 °C and a cold sink at 27 °C. What is its Carnot efficiency?',
    replies: ['93.7%', '50%', '43%', '57%'],
    right: 3,
    why: 'In kelvin the temperatures are 700 K and 300 K: η = 1 − 300/700 = 57%. Celsius gives 93.7%, which is wrong.',
  },
  {
    ask: 'Heat of 1200 kJ flows from a reservoir at 600 K to one at 300 K. What is the total entropy change?',
    replies: ['+2 kJ/K', '0 kJ/K', '−2 kJ/K', '+6 kJ/K'],
    right: 0,
    why: 'ΔS = −1200/600 + 1200/300 = −2 + 4 = +2 kJ/K. A positive total means the process is possible.',
  },
  {
    ask: 'An inventor’s engine takes 100 kJ from a source at 500 K and rejects 40 kJ to a sink at 300 K. Is this possible?',
    replies: [
      'Yes, it rejects less heat than it takes',
      'Yes, its efficiency is below 100%',
      'No, 60% is above the Carnot limit of 40%',
      'No, an engine cannot reject any heat',
    ],
    right: 2,
    why: 'W = 60 kJ, so η = 60%. The Carnot limit is 1 − 300/500 = 40%. Nothing can beat that between those temperatures, so the claim is impossible.',
  },
  {
    ask: 'A refrigerator removes 300 kJ from its cold space using 100 kJ of work. How much heat does it reject to the room?',
    replies: ['300 kJ', '400 kJ', '200 kJ', '100 kJ'],
    right: 1,
    why: 'Energy balance: Q_H = Q_L + W = 300 + 100 = 400 kJ. The COP is 3, and the room gets more heat than the fridge removed.',
  },
  {
    ask: 'In a steam cycle the turbine makes 900 kJ/kg, the pump uses 20 kJ/kg and the boiler adds 2500 kJ/kg. What is the thermal efficiency?',
    replies: ['36.0%', '36.8%', '38.5%', '35.2%'],
    right: 3,
    why: 'Net work is 900 − 20 = 880 kJ/kg. η = 880/2500 = 35.2%. Ignoring the pump gives 36.0%, and adding its work instead of subtracting it gives 36.8%.',
  },
  {
    ask: 'A 0.4 kg iron block (c = 0.45) at 150 °C goes into 1.5 kg of water (c = 4.18) at 20 °C. Ignoring losses, what is the final temperature?',
    replies: ['85 °C', '31.2 °C', '23.6 °C', '150 °C'],
    right: 2,
    why: '0.18 (150 − T) = 6.27 (T − 20) gives T = 152.4 / 6.45 = 23.6 °C. The plain average, 85 °C, ignores that the water’s m c is about 35 times larger than the iron’s.',
  },
  {
    ask: 'At 1000 kPa, h is 3158.2 kJ/kg at 350 °C and 3263.9 kJ/kg at 400 °C. What is h at 375 °C by straight-line interpolation?',
    replies: ['3,211 kJ/kg', '3,158 kJ/kg', '3,264 kJ/kg', '3,101 kJ/kg'],
    right: 0,
    why: '375 is halfway between 350 and 400, so h is halfway between the two values: (3158.2 + 3263.9) / 2 = 3,211 kJ/kg. The 3,158 and 3,264 are just the rows on either side.',
  },
  {
    ask: 'Water at 200 kPa has h = 1800 kJ/kg, with hf = 504.7 and hfg = 2201.6 kJ/kg. What is its quality?',
    replies: ['0.82', '0.59', '0.41', '1.00'],
    right: 1,
    why: 'x = (h − hf) / hfg = (1800 − 504.7) / 2201.6 = 0.59. Dividing 1800 by hfg without subtracting hf gives 0.82, a classic slip.',
  },
  {
    ask: 'At 100 kPa a student computes a quality of 1.10 from a measured enthalpy. What does that mean?',
    replies: [
      'The mixture is 110% vapor, which is fine',
      'The water is compressed liquid',
      'The table must have a typo',
      'The water is superheated vapor, so use the superheated table',
    ],
    right: 3,
    why: 'Quality only has meaning from 0 to 1 inside the dome. Above 1, the water is all vapor and hotter than Tsat, so the superheated table is the right one.',
  },
  {
    ask: 'A brochure claims a heat pump lifting heat from 7 °C to 27 °C has a COP of 18. What is the verdict?',
    replies: [
      'Possible, since 18 is under 100',
      'Impossible, since the Carnot COP is 15',
      'Possible, since heat pumps have no limit',
      'Impossible, since COP cannot exceed 3',
    ],
    right: 1,
    why: 'In kelvin the temperatures are 280 K and 300 K. COP_max = 300 / 20 = 15, and nothing can beat it. A claim of 18 breaks the second law. Real units reach perhaps 5 to 7 at this small lift.',
  },
  {
    ask: 'How much does the entropy of 5 kg of water change as it is heated from 300 K to 330 K? Use c = 4.18 kJ/(kg·K).',
    replies: ['1.99 kJ/K', '6.27 kJ/K', '0.20 kJ/K', '627 kJ/K'],
    right: 0,
    why: 'ΔS = m c ln(T₂/T₁) = 5 × 4.18 × ln(1.1) = 20.9 × 0.0953 = 1.99 kJ/K. Using the temperature difference 30 K gives 627, which is a number of kilojoules, not an entropy.',
  },
  {
    ask: 'A steam cycle has w_net = 800 kJ/kg and q_in = 2300 kJ/kg, with 15 kg/s of steam. How much heat does the condenser reject?',
    replies: ['12 MW', '34.5 MW', '1.5 MW', '22.5 MW'],
    right: 3,
    why: 'q_out = q_in − w_net = 2300 − 800 = 1500 kJ/kg. At 15 kg/s that is 22,500 kW = 22.5 MW. The 12 MW is the net power, and 34.5 MW is the heat input.',
  },
  {
    ask: 'A café heats 100 kg of water from 15 °C to 65 °C each day. How much heat is that in kWh? (1 kWh = 3600 kJ; c = 4.18.)',
    replies: ['0.58 kWh', '58.1 kWh', '5.81 kWh', '20.9 kWh'],
    right: 2,
    why: 'Q = 100 × 4.18 × 50 = 20,900 kJ. Divided by 3600 that is 5.81 kWh. The 20.9 is the same heat left in thousands of kJ, not kWh.',
  },
  {
    ask: 'A power plant’s overall efficiency is 34%. What is its approximate heat rate, using 3412 Btu per kWh?',
    replies: ['3,412 Btu/kWh', 'About 10,000 Btu/kWh', 'About 1,160 Btu/kWh', 'About 100 Btu/kWh'],
    right: 1,
    why: 'Heat rate = 3412 / η = 3412 / 0.34 ≈ 10,035 Btu/kWh. Multiplying by the efficiency instead gives 1,160, which would mean the plant burns less fuel than the electricity it makes.',
  },
  {
    ask: 'In a kettle test, 0.5 kg of water rises 30 K in 60 s on a 1,200 W kettle. What is the kettle’s efficiency? (c = 4.18.)',
    replies: ['87%', '115%', '63%', '13%'],
    right: 0,
    why: 'Q = 0.5 × 4.18 × 30 = 62.7 kJ. E = 1.2 kW × 60 s = 72 kJ. η = 62.7 / 72 = 87%. The 115% is the ratio upside down, and anything over 100% signals a slip.',
  },
];
